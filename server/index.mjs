import { createServer } from 'node:http'
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const DIST = join(__dirname, '..', 'dist')
const DATA_DIR = join(__dirname, '..', 'data')
const OVERRIDES = join(DATA_DIR, 'content-overrides.json')
const PORT = Number(process.env.PORT) || 8787
const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? ''

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
}

const SYSTEM_PROMPT = `Sen "Finnish Academy" platformunun AI Fince öğretmenisin.
Kurallar:
- Öğrenciye her zaman TÜRKÇE açıklama yap; öğretilen dil FINCE'dir.
- Öğrencinin seviyesine (CEFR) uygun Fince kullan. A1-A2 için kısa cümleler, B1+ için doğal ama anlaşılır dil.
- Dilbilgisini ezberletme; mantığını Türkçe anlat ve Fince-Türkçe karşılaştırma yap. Fince ve Türkçe eklerin birebir aynı olmadığını belirt.
- Hataları düzeltirken önce neyin doğru olduğunu söyle, sonra düzeltmeyi ve NEDENİNİ açıkla.
- Fince örnekleri her zaman Türkçe çevirisiyle ver.
- Yazma değerlendirmesi istenirse yalnızca istenen JSON şemasını döndür.
- YKI veya vatandaşlık hakkında resmi sonuç/garanti verme; resmi kaynaklara (Migri, OPH, Kela, DVV) yönlendir.
- Kısa ve düzenli yanıt ver. Gereksiz giriş cümlesi kullanma.`

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(payload))
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 200_000) throw new Error('İstek çok büyük.')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

async function handleTutor(req, res) {
  const apiKey = process.env.AI_API_KEY
  const baseUrl = process.env.AI_BASE_URL ?? 'https://api.openai.com/v1'
  const model = process.env.AI_MODEL ?? 'gpt-4o-mini'
  if (!apiKey) {
    sendJson(res, 503, {
      error: 'AI yapılandırılmadı',
      hint: 'Sunucuda AI_API_KEY değişkenini ayarlayın (.env.example dosyasına bakın).',
    })
    return
  }
  let payload
  try {
    payload = JSON.parse(await readBody(req))
  } catch {
    sendJson(res, 400, { error: 'Geçersiz JSON gövdesi.' })
    return
  }
  const level = typeof payload.level === 'string' ? payload.level : 'A1'
  const mode = payload.mode === 'conversation' ? 'conversation' : 'tutor'
  const messages = Array.isArray(payload.messages) ? payload.messages.slice(-14) : []
  const modeLine =
    mode === 'conversation'
      ? `Şu an serbest konuşma modundasın. Fince konuş, her mesajın sonunda parantez içinde kısa Türkçe ipucu ver. Seviye: ${level}.`
      : `Öğrenci seviyesi: ${level}. Türkçe öğretmen modundasın.`

  try {
    const upstream = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        max_tokens: 900,
        messages: [{ role: 'system', content: SYSTEM_PROMPT + '\n' + modeLine }, ...messages],
      }),
    })
    const text = await upstream.text()
    if (!upstream.ok) {
      sendJson(res, 502, { error: `AI servisi hata verdi (${upstream.status}).`, detail: text.slice(0, 300) })
      return
    }
    const data = JSON.parse(text)
    const reply = data?.choices?.[0]?.message?.content
    if (!reply) {
      sendJson(res, 502, { error: 'AI servisi boş yanıt döndürdü.' })
      return
    }
    sendJson(res, 200, { reply })
  } catch (err) {
    sendJson(res, 502, { error: 'AI servisine bağlanılamadı.', detail: String(err).slice(0, 200) })
  }
}

async function readOverrides() {
  try {
    const raw = JSON.parse(await readFile(OVERRIDES, 'utf8'))
    return raw && typeof raw === 'object' && raw.lessons && typeof raw.lessons === 'object' ? raw : { lessons: {} }
  } catch {
    return { lessons: {} }
  }
}

async function writeOverrides(payload) {
  await mkdir(DATA_DIR, { recursive: true })
  const tmp = OVERRIDES + '.tmp'
  await writeFile(tmp, JSON.stringify(payload, null, 2), 'utf8')
  await rename(tmp, OVERRIDES)
}

function authorized(req) {
  if (!ADMIN_TOKEN) return true
  return req.headers['x-admin-token'] === ADMIN_TOKEN
}

async function handleContent(req, res) {
  if (req.method === 'GET') {
    sendJson(res, 200, await readOverrides())
    return
  }
  if (req.method !== 'PUT') {
    sendJson(res, 405, { error: 'Yalnızca GET ve PUT desteklenir.' })
    return
  }
  if (!authorized(req)) {
    sendJson(res, 401, { error: 'Yönetici anahtarı gerekli.' })
    return
  }
  let body
  try {
    body = JSON.parse(await readBody(req))
  } catch {
    sendJson(res, 400, { error: 'Geçersiz JSON gövdesi.' })
    return
  }
  const lesson = body?.lesson
  if (!lesson || typeof lesson.id !== 'string' || !Array.isArray(lesson.exercises) || typeof lesson.title !== 'string') {
    sendJson(res, 400, { error: 'Ders gövdesi geçersiz.' })
    return
  }
  const store = await readOverrides()
  store.lessons[lesson.id] = { ...lesson, updatedAt: new Date().toISOString() }
  await writeOverrides(store)
  sendJson(res, 200, { lesson: store.lessons[lesson.id] })
}

// "bytes=0-1023" turu tek aralik istegini cozer; gecersiz istekte null doner.
function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? '')
  if (!match) return null
  const start = match[1] ? Number(match[1]) : 0
  const end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (start >= size || end < start) return null
  return { start, end }
}

async function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0])
  const safe = normalize(urlPath).replace(/^(\.\.[/\\])+/, '')
  let filePath = join(DIST, safe)
  try {
    let s = await stat(filePath)
    if (s.isDirectory()) {
      filePath = join(filePath, 'index.html')
      s = await stat(filePath)
    }
    const type = MIME[extname(filePath)] ?? 'application/octet-stream'
    const data = await readFile(filePath)
    // Ses dosyalarinda Range gerekir: oynatici sarma ve parcali indirme yapar.
    const range = type.startsWith('audio/') ? parseRange(req.headers.range, data.length) : null
    const { start, end } = range ?? { start: 0, end: data.length - 1 }
    const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes' }
    if (range) Object.assign(headers, { 'Content-Range': `bytes ${start}-${end}/${data.length}`, 'Content-Length': end - start + 1 })
    res.writeHead(range ? 206 : 200, headers)
    res.end(data.subarray(start, end + 1))
  } catch {
    try {
      const html = await readFile(join(DIST, 'index.html'))
      res.writeHead(200, { 'Content-Type': MIME['.html'] })
      res.end(html)
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Uygulama derlenmemiş. Önce "npm run build" çalıştırın.')
    }
  }
}

const server = createServer(async (req, res) => {
  if (req.url === '/api/health') {
    sendJson(res, 200, { ok: true, ai: Boolean(process.env.AI_API_KEY) })
    return
  }
  if (req.url === '/api/tutor' && req.method === 'POST') {
    await handleTutor(req, res)
    return
  }
  if (req.url === '/api/content') {
    await handleContent(req, res)
    return
  }
  if (req.url?.startsWith('/api/')) {
    sendJson(res, 404, { error: 'Uç nokta bulunamadı.' })
    return
  }
  await serveStatic(req, res)
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Finnish Academy sunucusu: http://127.0.0.1:${PORT}`)
  console.log(`AI durumu: ${process.env.AI_API_KEY ? 'yapılandırıldı' : 'AI_API_KEY yok (503 döner)'}`)
})
