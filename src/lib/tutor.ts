// AI ogretmen istemcisi. Anahtar tarayicida tutulmaz: istek /api/tutor ucuna gider,
// anahtar yalnizca sunucuda (server/index.mjs) okunur.

export interface TutorMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface TutorReply {
  ok: boolean
  reply?: string
  error?: string
  configured: boolean
}

export async function checkAiStatus(): Promise<{ configured: boolean }> {
  try {
    const res = await fetch('/api/health')
    if (!res.ok) return { configured: false }
    const json = (await res.json()) as { ai?: boolean }
    return { configured: Boolean(json.ai) }
  } catch {
    return { configured: false }
  }
}

export async function askTutor(
  messages: TutorMessage[],
  level: string,
  mode: 'tutor' | 'conversation',
): Promise<TutorReply> {
  try {
    const res = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, level, mode }),
    })
    if (res.status === 503) {
      return {
        ok: false,
        configured: false,
        error:
          'AI servisi yapılandırılmadı. Sunucuda AI_API_KEY ayarlanmalı. Anahtar tarayıcıya gönderilmez.',
      }
    }
    const json = (await res.json()) as { reply?: string; error?: string }
    if (!res.ok || !json.reply) {
      return { ok: false, configured: true, error: json.error ?? 'AI yanıtı alınamadı.' }
    }
    return { ok: true, reply: json.reply, configured: true }
  } catch {
    return {
      ok: false,
      configured: false,
      error:
        'AI sunucusuna ulaşılamadı. Geliştirme için "npm run server" komutunu ve Vite proxy ayarını kontrol edin.',
    }
  }
}

export async function evaluateWritingWithAi(text: string, level: string, taskBrief: string): Promise<string | null> {
  const res = await askTutor(
    [
      {
        role: 'user',
        content: `Aşağıdaki Fince yazıyı ${level} seviyesine göre değerlendir. Görev: ${taskBrief}\n\n---\n${text}\n---\n\nYanıtı SADECE şu JSON şemasında ver: {"score": 0-100, "estimatedLevel": "A1|A2|B1|B2|C1|C2", "grammar":0-100,"vocabulary":0-100,"structure":0-100,"spelling":0-100,"coherence":0-100,"issues":[{"fragment":"...","type":"...","explanation":"Türkçe","suggestion":"..."}],"strengths":["..."],"nextSteps":["..."]}. Açıklamalar Türkçe olsun.`,
      },
    ],
    level,
    'tutor',
  )
  if (!res.ok || !res.reply) return null
  return res.reply
}
