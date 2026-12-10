import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, CalendarDays, CheckCircle2, Cloud, Download, Flame, KeyRound, RefreshCw, Shield, Snowflake, Trash2, Upload } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { backupReminderText, downloadBackup, shouldRemindBackup } from '../lib/backup'
import { freezeAvailable } from '../lib/streak'
import { buildExamPlan, phaseLabel } from '../lib/examPlan'
import { checkAiStatus } from '../lib/tutor'
import { roadmapLevels } from '../data/roadmap'
import type { CEFR } from '../types'
import { Card, PageHeader, SuccessNote } from '../components/ui'

export default function SettingsPage() {
  const {
    data,
    account,
    renameProfile,
    setLevel,
    setDailyGoal,
    setExamDate,
    cloud,
    resetPassword,
    deleteAccount,
    resetProgress,
    importUserData,
    markBackupDownloaded,
    syncNow,
    pullFromCloud,
  } = useAcademy()
  const [name, setName] = useState(data.profile.name)
  const [saved, setSaved] = useState(false)
  const [newPw, setNewPw] = useState('')
  const [pwMsg, setPwMsg] = useState<string | null>(null)
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null)
  const [confirmDelete, setConfirmDelete] = useState('')
  const [confirmReset, setConfirmReset] = useState('')
  const [importMsg, setImportMsg] = useState<string | null>(null)
  const [syncMsg, setSyncMsg] = useState<string | null>(null)
  const [busySync, setBusySync] = useState<'push' | 'pull' | null>(null)
  const [examDateInput, setExamDateInput] = useState(data.examDate ?? '')
  const [examMsg, setExamMsg] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    void checkAiStatus().then((s) => setAiConfigured(s.configured))
  }, [])

  // Yedekten geri yükleme sonrası form alanı da yeni adı göstermeli.
  useEffect(() => {
    setName(data.profile.name)
  }, [data.profile.name])

  // Tarih başka yerden (yedek geri yükleme) değişirse giriş alanı güncel kalır.
  useEffect(() => {
    setExamDateInput(data.examDate ?? '')
  }, [data.examDate])

  const download = () => {
    if (downloadBackup(data, account?.email)) markBackupDownloaded()
  }

  const plan = buildExamPlan(data)
  const backupStale = shouldRemindBackup(data)
  const backupDate = data.lastBackupAt ? new Date(data.lastBackupAt).toLocaleDateString('tr-TR') : null

  // Gecen haftanin ortalamasina gore gercekci bir hedef onerisi.
  const weekAverage = (() => {
    let sum = 0
    for (let i = 0; i < 7; i++) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      sum += data.activity[d.toISOString().slice(0, 10)] ?? 0
    }
    return Math.round(sum / 7)
  })()
  const suggestedGoal = ([15, 30, 45, 60] as const).find((g) => g >= weekAverage + 5) ?? 60

  const restore = async (file: File) => {
    setImportMsg(null)
    try {
      const payload: unknown = JSON.parse(await file.text())
      if (!window.confirm('Bu dosya bu cihazdaki mevcut ilerlemenizin üzerine yazılacak. Devam edilsin mi?')) return
      const result = importUserData(payload)
      setImportMsg(result.ok ? 'Yedek yüklendi. İlerleme dosyadan geri getirildi.' : result.error ?? 'Yedek yüklenemedi.')
    } catch {
      setImportMsg('Dosya okunamadı. Geçerli bir JSON yedeği seçin.')
    }
  }

  return (
    <div className="animate-soft-in space-y-5">
      <PageHeader
        kicker="Hesap ve tercihler"
        title="Ayarlar"
        subtitle="Profilinizi, günlük hedefinizi ve verilerinizi yönetin."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-sm font-bold">Profil</h2>
          <div className="mt-3 space-y-3">
            <div>
              <label className="label" htmlFor="pname">Ad</label>
              <input id="pname" className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="pemail">E-posta</label>
              <input id="pemail" className="input bg-slate-50" value={account?.email ?? ''} readOnly />
              <p className="mt-1 text-[11px] text-slate-400">E-posta değişikliği bu sürümde desteklenmiyor.</p>
            </div>
            <div>
              <label className="label" htmlFor="plevel">Seviyem</label>
              <select id="plevel" className="input" value={data.profile.level} onChange={(e) => setLevel(e.target.value as CEFR)}>
                {roadmapLevels.map((r) => (
                  <option key={r.level} value={r.level}>{r.level} — {r.title}</option>
                ))}
              </select>
            </div>
            <button
              className="btn-primary text-xs"
              onClick={() => {
                renameProfile(name.trim() || data.profile.name)
                setSaved(true)
                setTimeout(() => setSaved(false), 2500)
              }}
            >
              Kaydet
            </button>
            {saved && <p className="text-xs font-semibold text-emerald-600">Profil güncellendi.</p>}
          </div>
        </Card>

        <Card>
          <h2 className="text-sm font-bold">Günlük hedef</h2>
          <p className="mt-1 text-xs text-slate-500">Hedef, günlük öneri ve ilerleme hesabını etkiler.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {([15, 30, 45, 60] as const).map((g) => (
              <button
                key={g}
                onClick={() => setDailyGoal(g)}
                className={`rounded-xl border p-3 text-sm font-semibold ${
                  data.profile.dailyGoal === g ? 'border-finland-600 bg-finland-50 text-finland-800' : 'border-frost text-slate-600 hover:bg-slate-50'
                }`}
              >
                {g} dakika
              </button>
            ))}
          </div>
          <div className="mt-5 border-t border-frost pt-4">
            <h3 className="flex items-center gap-1.5 text-sm font-bold"><KeyRound size={14} /> {cloud.enabled ? 'Şifre sıfırlama' : 'Şifre değiştir'}</h3>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              {!cloud.enabled && (
                <input
                  type="password"
                  className="input"
                  placeholder="Yeni şifre (en az 8 karakter)"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  minLength={8}
                />
              )}
              <button
                className="btn-secondary text-xs"
                onClick={async () => {
                  if (!account) return
                  const res = await resetPassword(account.email, newPw)
                  if (res.ok && cloud.enabled) {
                    setPwMsg(res.message ?? 'Sıfırlama bağlantısı e-postanıza gönderildi.')
                    return
                  }
                  setPwMsg(res.ok ? 'Şifre güncellendi.' : res.error ?? 'Hata')
                  setNewPw('')
                }}
              >
                {cloud.enabled ? 'Sıfırlama e-postası gönder' : 'Güncelle'}
              </button>
            </div>
            {cloud.enabled && (
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                Bulut modunda şifre burada değiştirilmez. Bağlantı e-posta adresinize gider.
              </p>
            )}
            {pwMsg && <p className="mt-1 text-xs text-slate-600">{pwMsg}</p>}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold"><CalendarDays size={15} /> Sınav planı</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          YKI sınav tarihinizi girin. Pano, kalan güne göre günlük odak ve haftalık çalışma hedefi gösterir. Tarih girmezseniz pano sizi
          tarih eklemeye yönlendirir.
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <div className="min-w-[180px]">
            <label className="label" htmlFor="examdate">Sınav tarihi</label>
            <input
              id="examdate"
              type="date"
              className="input"
              value={examDateInput}
              onChange={(e) => setExamDateInput(e.target.value)}
            />
          </div>
          <button
            className="btn-primary text-xs"
            onClick={() => {
              setExamDate(examDateInput || null)
              setExamMsg(examDateInput ? 'Sınav tarihi kaydedildi.' : 'Sınav tarihi temizlendi.')
            }}
          >
            Sınav tarihini kaydet
          </button>
          {data.examDate && (
            <button
              className="btn-secondary text-xs"
              onClick={() => {
                setExamDate(null)
                setExamDateInput('')
                setExamMsg('Sınav tarihi temizlendi.')
              }}
            >
              Temizle
            </button>
          )}
        </div>
        {examMsg && <p className="mt-2 text-xs font-semibold text-emerald-600">{examMsg}</p>}
        {plan.examDate && (
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            {new Date(`${plan.examDate}T12:00:00`).toLocaleDateString('tr-TR')} · {phaseLabel(plan.phase)} · {Math.max(0, plan.daysLeft)} gün
            kaldı · haftalık hedef {plan.weeklyTargetMinutes} dk.
          </p>
        )}
        <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
          Plan yalnızca bu cihazdaki kayıtlara dayanır; resmî sınav sonucu veya garanti değildir.
        </p>
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950"><Flame size={15} /> Seri ve hedef önerisi</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-frost p-3">
            <p className="text-xs font-semibold text-slate-500">Günlük seri</p>
            <p className="mt-1 text-2xl font-extrabold text-finland-950">{data.streakCount} gün</p>
            <p className="mt-1 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-600">
              <Snowflake size={13} className="mt-0.5 shrink-0 text-finland-500" />
              {freezeAvailable(data)
                ? 'Seri dondurma hakkı hazır. Bir gün çalışmazsanız seri bozulmaz; hak haftada bir yenilenir.'
                : 'Seri dondurma hakkı bu hafta kullanıldı. Yedi gün sonra yeniden hazır olur.'}
            </p>
          </div>
          <div className="rounded-xl border border-frost p-3">
            <p className="text-xs font-semibold text-slate-500">Hedef önerisi</p>
            <p className="mt-1 text-2xl font-extrabold text-finland-950">
              {weekAverage > 0 ? `${suggestedGoal} dk` : '—'}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
              {weekAverage > 0
                ? `Son 7 günde ortalama ${weekAverage} dakika çalıştınız. Hedefiniz şu an ${data.profile.dailyGoal} dakika.`
                : 'Henüz çalışma kaydı yok. İlk oturumdan sonra hedef önerisi görünür.'}
            </p>
            {weekAverage > 0 && suggestedGoal !== data.profile.dailyGoal && (
              <button className="btn-secondary mt-2 text-[11px]" onClick={() => setDailyGoal(suggestedGoal)}>
                {suggestedGoal} dakikayı hedef yap
              </button>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold"><Cloud size={15} /> Bulut eşitleme</h2>
        {cloud.enabled ? (
          <>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              İlerlemeniz Firebase'de hesabınıza bağlı saklanır. Giriş yaptığınız her cihazda aynı veriyi görürsünüz. Her değişiklik
              birkaç saniye içinde gönderilir; çevrimdışıyken cihazda kalır ve bağlantı gelince yazılır.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="chip">
                {cloud.status === 'syncing' ? 'Eşitleniyor…' : cloud.status === 'error' ? 'Eşitleme hatası' : 'Eşitlendi'}
              </span>
              {cloud.lastSyncAt && (
                <span className="text-slate-500">Son eşitleme: {new Date(cloud.lastSyncAt).toLocaleString('tr-TR')}</span>
              )}
            </div>
            {cloud.error && <p role="alert" className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{cloud.error}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                className="btn-secondary text-xs"
                disabled={busySync !== null}
                onClick={async () => {
                  setBusySync('push')
                  setSyncMsg(null)
                  const ok = await syncNow()
                  setSyncMsg(ok ? 'Bu cihazdaki ilerleme buluta gönderildi.' : 'Eşitleme tamamlanamadı. Bağlantıyı kontrol edin.')
                  setBusySync(null)
                }}
              >
                <RefreshCw size={14} /> {busySync === 'push' ? 'Gönderiliyor…' : 'Şimdi eşitle'}
              </button>
              <button
                className="btn-secondary text-xs"
                disabled={busySync !== null}
                onClick={async () => {
                  if (!window.confirm('Buluttaki ilerleme bu cihaza getirilecek ve bu cihazdaki değişikliklerin üzerine yazılacak. Devam edilsin mi?')) return
                  setBusySync('pull')
                  setSyncMsg(null)
                  const res = await pullFromCloud()
                  setSyncMsg(res.ok ? 'Buluttaki ilerleme bu cihaza getirildi.' : res.error ?? 'Buluttan getirilemedi.')
                  setBusySync(null)
                }}
              >
                <Cloud size={14} /> {busySync === 'pull' ? 'Getiriliyor…' : 'Buluttan getir'}
              </button>
            </div>
            {syncMsg && <p className="mt-2 text-xs font-semibold text-emerald-600">{syncMsg}</p>}
          </>
        ) : (
          <>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Bulut eşitleme kapalı. İlerleme yalnızca bu cihazda tutulur. Açmak için bir Firebase projesi oluşturun; e-posta/şifre
              girişini ve Firestore'u açın; web uygulaması ayarlarındaki değerleri derleme ortamına ekleyin.
            </p>
            <code className="mt-2 block rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">
              VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID
            </code>
          </>
        )}
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold"><Shield size={15} /> Gizlilik ve verileriniz</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          {cloud.enabled
            ? 'Öğrenme verileri Firebase bulutunda hesabınıza bağlı saklanır ve bu cihazda çevrimdışı kopyası tutulur. Şifrenizi yalnızca Firebase yönetir; uygulama şifreyi görmez. Verilerinizi JSON olarak indirebilir veya hesabınızı silebilirsiniz.'
            : 'Bu sürümde öğrenme verileri yalnızca bu cihazın tarayıcı deposunda (localStorage) saklanır ve hesabınıza bağlıdır. Şifreler PBKDF2-SHA256 ile özetlenir; düz metin şifre saklanmaz. Verilerinizi JSON olarak indirebilir, başka bir cihazda aynı hesaba yükleyebilir veya hesabınızı silebilirsiniz.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-secondary text-xs" onClick={download}><Download size={14} /> Verilerimi indir (JSON)</button>
          <button className="btn-secondary text-xs" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> Yedekten geri yükle
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              event.target.value = ''
              if (file) void restore(file)
            }}
          />
        </div>
        <p className={`mt-2 text-[11px] font-semibold leading-relaxed ${backupStale ? 'text-amber-700' : 'text-emerald-700'}`}>
          {backupStale
            ? `${backupReminderText(data)} Tarayıcı verisi silinirse ilerleme kaybolur; haftada bir yedek almanızı öneririz.`
            : `Yedek güncel: ${backupDate}. Başka bir cihazda geri yüklemek için bu dosyayı saklayın.`}
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
          Geri yükleme, dosyadaki ders, kelime, sınav ve hata defteri kayıtlarını bu hesaba kopyalar. İşlemden önce onay istenir.
        </p>
        {importMsg && (
          <p className={`mt-2 text-xs font-semibold ${importMsg.startsWith('Yedek yüklendi') ? 'text-emerald-600' : 'text-rose-600'}`}>
            {importMsg}
          </p>
        )}
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
          <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900"><AlertTriangle size={14} /> İlerlemeyi sıfırla</p>
          <p className="mt-1 text-[11px] text-amber-900/90">Tüm ders, kelime ve sınav kayıtlarınız silinir. Hesabınız kalır.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input className="input max-w-[200px]" placeholder='SIFIRLA yazın' value={confirmReset} onChange={(e) => setConfirmReset(e.target.value)} />
            <button
              className="btn-secondary text-xs"
              disabled={confirmReset !== 'SIFIRLA'}
              onClick={() => {
                resetProgress()
                setConfirmReset('')
              }}
            >
              İlerlemeyi sıfırla
            </button>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-bold">AI öğretmen durumu</h2>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <CheckCircle2 size={14} className={aiConfigured ? 'text-emerald-500' : 'text-slate-300'} />
          {aiConfigured === null ? 'Kontrol ediliyor…' : aiConfigured ? 'Yapılandırıldı (sunucu üzerinden)' : 'Yapılandırılmadı — AI_API_KEY gerekli'}
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          Anahtar yalnızca sunucuda tutulur. Kurulum: .env.example → .env, ardından npm run build ve npm run server. Anahtar
          yoksa AI sohbeti kapalıdır; platform sahte cevap üretmez.
        </p>
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold text-rose-700"><Trash2 size={15} /> Hesabı sil</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Hesabınız ve bu cihazdaki tüm öğrenme verileriniz kalıcı olarak silinir. Bu işlem geri alınamaz.
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <input className="input max-w-[240px]" placeholder="SİL yazın" value={confirmDelete} onChange={(e) => setConfirmDelete(e.target.value)} />
          <button className="btn-danger text-xs" disabled={confirmDelete !== 'SİL'} onClick={deleteAccount}>
            Hesabı kalıcı olarak sil
          </button>
        </div>
      </Card>

      <SuccessNote>
        İçerik doğrulama: Finlandiya kurumları ve YKI bilgileri 2026-12 tarihinde gözden geçirilmiştir. Değişebilen ücret, süre ve
        koşullar için migri.fi, kela.fi, oph.fi ve infofinland.fi adreslerini kontrol edin.
      </SuccessNote>
    </div>
  )
}
