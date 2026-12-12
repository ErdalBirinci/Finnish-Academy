// Yedek dosyasını Dropbox, OneDrive veya Google Drive klasörüne bağlar.
// Tarayıcının "File System Access" API'si kullanılır: dosya bir kez seçilir,
// uygulama her değişiklikte aynı dosyaya yazar. Bulut uygulaması dosyayı
// diğer cihazlara taşır. Sunucu gerekmez.

const META_KEY = 'fa.filesync.v1'
const DB_NAME = 'fa.filesync.db'
const STORE_NAME = 'handles'
const HANDLE_KEY = 'progress'
const DAY_MS = 24 * 60 * 60 * 1000

export interface SyncMeta {
  /** Kullanıcının seçtiği dosyanın adı. */
  fileName: string
  /** Bu cihaz dosyaya en son yazdığında içeriğin özeti. */
  hash: string
  /** Bu cihazın dosyaya en son yazdığı zaman (ISO). */
  savedAt: string
}

interface WritableFileStream {
  write: (data: Blob | string) => Promise<void>
  close: () => Promise<void>
}

/** Tarayıcı dosya tanıtıcısının bu uygulamada kullandığımız parçası. */
export interface SyncFileHandle {
  name: string
  getFile: () => Promise<File>
  createWritable: () => Promise<WritableFileStream>
  queryPermission?: (options: { mode: 'readwrite' }) => Promise<string>
  requestPermission?: (options: { mode: 'readwrite' }) => Promise<string>
}

export type SyncResult = { ok: true; text?: string } | { ok: false; cancelled?: boolean; error?: string }

interface PickerWindow {
  showSaveFilePicker?: (options: unknown) => Promise<SyncFileHandle>
  showOpenFilePicker?: (options: unknown) => Promise<SyncFileHandle[]>
}

const FILE_OPTIONS = {
  suggestedName: 'finnish-academy-yedek.json',
  types: [{ description: 'Finnish Academy yedeği', accept: { 'application/json': ['.json'] } }],
}

function pickerWindow(): PickerWindow | null {
  if (typeof window === 'undefined') return null
  return window as unknown as PickerWindow
}

/** Tarayıcı dosya eşitlemeyi destekliyor mu? (Chrome, Edge ve Chromium tabanlı tarayıcılar) */
export function syncSupported(): boolean {
  const w = pickerWindow()
  return Boolean(w && typeof w.showSaveFilePicker === 'function' && typeof w.showOpenFilePicker === 'function')
}

/** Metnin kısa özeti. Dosya başka cihazda değişti mi anlamak için kullanılır. */
export function hashText(text: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return `${hash.toString(16)}-${text.length.toString(16)}`
}

export function syncMeta(): SyncMeta | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(META_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<SyncMeta>
    if (!parsed || typeof parsed.fileName !== 'string') return null
    return { fileName: parsed.fileName, hash: parsed.hash ?? '', savedAt: parsed.savedAt ?? '' }
  } catch {
    return null
  }
}

function writeMeta(meta: SyncMeta) {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta))
  } catch {
    // Depo doluysa eşitleme yine çalışır; yalnızca son yazma bilgisi tutulmaz.
  }
}

function clearMeta() {
  try {
    localStorage.removeItem(META_KEY)
  } catch {
    // yoksay
  }
}

/** Dosyaya son 7 gün içinde yazıldıysa yedek hatırlatması gerekmez. */
export function isFileSyncFresh(meta: SyncMeta | null, now = new Date(), days = 7): boolean {
  if (!meta?.savedAt) return false
  const time = Date.parse(meta.savedAt)
  if (Number.isNaN(time)) return false
  return now.getTime() - time < days * DAY_MS
}

// ---- Tarayıcı dosya tanıtıcısı deposu (IndexedDB) ----

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME)
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Dosya deposu açılamadı'))
  })
}

// Tarayıcı tanıtıcıyı depoya yazamazsa bağlantı bu oturumda bellekte tutulur.
let memoryHandle: SyncFileHandle | null = null

async function putHandle(handle: SyncFileHandle): Promise<void> {
  memoryHandle = handle
  try {
    const db = await openDb()
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(handle, HANDLE_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => resolve()
      tx.onabort = () => resolve()
    })
    db.close()
  } catch {
    // Tarayıcı tanıtıcıyı saklayamazsa bağlantı bu oturumda bellekte kalır.
  }
}

/** Bağlı dosya tanıtıcısı; yoksa null. */
export async function readHandle(): Promise<SyncFileHandle | null> {
  if (memoryHandle) return memoryHandle
  if (typeof indexedDB === 'undefined') return null
  try {
    const db = await openDb()
    const handle = await new Promise<SyncFileHandle | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const request = tx.objectStore(STORE_NAME).get(HANDLE_KEY)
      request.onsuccess = () => {
        memoryHandle = (request.result as SyncFileHandle | undefined) ?? null
        resolve(memoryHandle)
      }
      request.onerror = () => reject(request.error)
    })
    db.close()
    return handle
  } catch {
    return null
  }
}

/** Yazma izni var mı? ask=true ise tarayıcı kullanıcıya sorar. */
async function hasPermission(handle: SyncFileHandle, ask: boolean): Promise<boolean> {
  const query = handle.queryPermission
  if (typeof query !== 'function') return true
  try {
    if ((await query.call(handle, { mode: 'readwrite' })) === 'granted') return true
  } catch {
    return true
  }
  if (!ask || typeof handle.requestPermission !== 'function') return false
  try {
    return (await handle.requestPermission({ mode: 'readwrite' })) === 'granted'
  } catch {
    return false
  }
}

async function writeHandle(handle: SyncFileHandle, text: string): Promise<void> {
  const writable = await handle.createWritable()
  await writable.write(text)
  await writable.close()
  writeMeta({ fileName: handle.name, hash: hashText(text), savedAt: new Date().toISOString() })
}

// ---- Kullanıcı eylemleri ----

/** Dosya seçer. 'new' yeni dosya oluşturur, 'existing' var olan dosyayı bağlar. */
export async function connectFile(mode: 'new' | 'existing', localText: string): Promise<SyncResult> {
  const w = pickerWindow()
  if (!w?.showSaveFilePicker || !w.showOpenFilePicker) {
    return { ok: false, error: 'Bu tarayıcı dosya eşitlemeyi desteklemiyor. Chrome veya Edge kullanın.' }
  }
  try {
    const handle =
      mode === 'new'
        ? await w.showSaveFilePicker(FILE_OPTIONS)
        : (await w.showOpenFilePicker({ ...FILE_OPTIONS, multiple: false }))[0]
    if (!handle) return { ok: false, cancelled: true }
    if (!(await hasPermission(handle, true))) {
      return { ok: false, error: 'Tarayıcı dosya izni vermedi. Yeniden deneyin.' }
    }
    if (mode === 'new') {
      await writeHandle(handle, localText)
      await putHandle(handle)
      return { ok: true }
    }
    const text = await (await handle.getFile()).text()
    if (!text.trim()) {
      // Boş dosya: bu cihazdaki veri yazılır.
      await writeHandle(handle, localText)
      await putHandle(handle)
      return { ok: true, text: localText }
    }
    writeMeta({ fileName: handle.name, hash: hashText(text), savedAt: new Date().toISOString() })
    await putHandle(handle)
    return { ok: true, text }
  } catch (error) {
    if ((error as { name?: string }).name === 'AbortError') return { ok: false, cancelled: true }
    return { ok: false, error: 'Dosya seçilemedi. Yeniden deneyin.' }
  }
}

/** Bağlı dosyayı okur. */
export async function readConnectedFile(): Promise<SyncResult> {
  const handle = await readHandle()
  if (!handle) return { ok: false, error: 'Bağlı dosya yok.' }
  if (!(await hasPermission(handle, false))) return { ok: false, error: 'Tarayıcı dosya iznini yenilemek gerekiyor.' }
  try {
    return { ok: true, text: await (await handle.getFile()).text() }
  } catch {
    return { ok: false, error: 'Dosya okunamadı. Bulut klasörü erişilebilir mi?' }
  }
}

/** Bağlı dosyaya yazar. İzin yoksa false döner. */
export async function writeConnectedFile(text: string): Promise<SyncResult> {
  const handle = await readHandle()
  if (!handle) return { ok: false, error: 'Bağlı dosya yok.' }
  if (!(await hasPermission(handle, false))) return { ok: false, error: 'Tarayıcı dosya izni gerekiyor.' }
  try {
    await writeHandle(handle, text)
    return { ok: true }
  } catch {
    return { ok: false, error: 'Dosyaya yazılamadı. Bulut senkronu meşgul olabilir.' }
  }
}

/** Bağlantıyı keser; dosya diskte kalır. */
export async function disconnectFile(): Promise<void> {
  clearMeta()
  memoryHandle = null
  try {
    const db = await openDb()
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).delete(HANDLE_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => resolve()
    })
    db.close()
  } catch {
    // Tanıtıcı silinemezse de bağlantı bilgisi temizlendi.
  }
}

let writeTimer: number | undefined

/**
 * Veri değişikliğinden sonra bağlı dosyaya yazar.
 * Tarayıcı izin soramayacağı için izin yoksa sessizce atlar.
 */
export function scheduleFileWrite(dataText: () => string) {
  if (typeof window === 'undefined' || !syncMeta()) return
  if (writeTimer) window.clearTimeout(writeTimer)
  writeTimer = window.setTimeout(() => {
    writeTimer = undefined
    void writeConnectedFile(dataText())
  }, 2000)
}

export function cancelFileWrite() {
  if (writeTimer && typeof window !== 'undefined') {
    window.clearTimeout(writeTimer)
    writeTimer = undefined
  }
}
