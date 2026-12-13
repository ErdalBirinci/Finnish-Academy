import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, CalendarDays, CheckCircle2, Download, Flame, KeyRound, Shield, Snowflake, Trash2, Upload, Users } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { backupReminderText, downloadBackup, shouldRemindBackup } from '../lib/backup'
import { freezeAvailable } from '../lib/streak'
import { buildExamPlan, phaseLabel } from '../lib/examPlan'
import { listAccounts } from '../lib/storage'
import { downloadVault, exportVault, importVault } from '../lib/vault'
import { checkAiStatus } from '../lib/tutor'
import { roadmapLevels } from '../data/roadmap'
import type { CEFR } from '../types'
import { Card, PageHeader, SuccessNote } from '../components/ui'
import { BackupSnapshots } from '../components/BackupSnapshots'
import { FileSyncCard } from '../components/FileSyncCard'
import { TransferCard } from '../components/TransferCard'
import { isFileSyncFresh, syncMeta } from '../lib/filesync'
import { StorageHealthCard } from '../components/StorageHealthCard'
import { AccessibilityCard } from '../components/AccessibilityCard'
import { ThemeCard } from '../components/ThemeCard'
import { AppLockCard } from '../components/AppLockCard'

export default function SettingsPage() {
  const {
    data,
    account,
    renameProfile,
    setLevel,
    setDailyGoal,
    setExamDate,
    resetPassword,
    deleteAccount,
    resetProgress,
    importUserData,
    markBackupDownloaded,
    refreshAccount,
  } = useAcademy()
  const [name, setName] = useState(data.profile.name)
  const [saved, setSaved] = useState(false)
  const [newPw, setNewPw] = useState('')
  const [pwMsg, setPwMsg] = useState<string | null>(null)
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null)
  const [confirmDelete, setConfirmDelete] = useState('')
  const [confirmReset, setConfirmReset] = useState('')
  const [importMsg, setImportMsg] = useState<string | null>(null)
  const [examDateInput, setExamDateInput] = useState(data.examDate ?? '')
  const [examMsg, setExamMsg] = useState<string | null>(null)
  const [vaultMsg, setVaultMsg] = useState<string | null>(null)
  const [replaceVault, setReplaceVault] = useState(false)
  const fileRef = useRef<HTMLInputElement | null>(null)
  const vaultRef = useRef<HTMLInputElement | null>(null)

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
  const backupStale = shouldRemindBackup(data) && !isFileSyncFresh(syncMeta())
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

  const exportAllAccounts = () => {
    setVaultMsg(null)
    const count = listAccounts().length
    if (!count) {
      setVaultMsg('Bu cihazda kayıtlı hesap yok.')
      return
    }
    const ok = downloadVault(exportVault())
    setVaultMsg(
      ok
        ? `${count} hesap tek dosyaya indirildi. Dosya şifre özetleri içerir; güvenli bir yerde saklayın.`
        : 'Dosya indirilemedi. Tarayıcı indirme iznini kontrol edin.',
    )
  }

  const importAllAccounts = async (file: File) => {
    setVaultMsg(null)
    try {
      const payload: unknown = JSON.parse(await file.text())
      if (replaceVault && !window.confirm('Dosyadaki hesaplar bu cihazdakilerin yerine geçecek. Dosyada olmayan hesaplar silinecek. Devam edilsin mi?')) return
      const result = importVault(payload, replaceVault ? 'replace' : 'merge')
      if (!result.ok || !result.summary) {
        setVaultMsg(result.error ?? 'Hesap yedeği yüklenemedi.')
        return
      }
      refreshAccount()
      const s = result.summary
      setVaultMsg(
        `Hesap yedeği yüklendi: ${s.added} hesap eklendi, ${s.updated} güncellendi, ${s.skipped} atlandı.` +
          (replaceVault ? ' Dosyada olmayan hesaplar silindi.' : ' Mevcut şifreler korundu; daha ileri veri tutuldu.'),
      )
    } catch {
      setVaultMsg('Dosya okunamadı. Geçerli bir hesap yedeği seçin.')
    }
  }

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
        subtitle="Sık kullanılan ayarlar üstte. Görünüm ve veri araçları katlanmış bölümlerde."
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
            <h3 className="flex items-center gap-1.5 text-sm font-bold"><KeyRound size={14} /> Şifre değiştir</h3>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                type="password"
                className="input"
                placeholder="Yeni şifre (en az 8 karakter)"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                minLength={8}
              />
              <button
                className="btn-secondary text-xs"
                onClick={async () => {
                  if (!account) return
                  const res = await resetPassword(account.email, newPw)
                  setPwMsg(res.ok ? 'Şifre güncellendi.' : res.error ?? 'Hata')
                  setNewPw('')
                }}
              >
                Güncelle
              </button>
            </div>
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

      <details className="rounded-2xl border border-frost bg-white/70 p-4">
        <summary className="cursor-pointer text-sm font-bold text-finland-950">
          Görünüm ve erişilebilirlik
          <span className="ml-2 text-xs font-normal text-slate-400">Yazı boyutu, tema, karşıtlık</span>
        </summary>
        <div className="mt-4 space-y-5">
          <AccessibilityCard />
          <ThemeCard />
        </div>
      </details>

      <details className="rounded-2xl border border-frost bg-white/70 p-4">
        <summary className="cursor-pointer text-sm font-bold text-finland-950">
          Yedek, veri ve güvenlik
          <span className="ml-2 text-xs font-normal text-slate-400">Otomatik kopya, depolama, hesap yedeği, kilit</span>
        </summary>
        <div className="mt-4 space-y-5">
          <FileSyncCard />
          <TransferCard />
          <BackupSnapshots />

      <StorageHealthCard />

      <AppLockCard />

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold"><Users size={15} /> Tüm hesapların yedeği</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Bu cihazdaki {listAccounts().length} hesabın profilini ve ilerlemesini tek JSON dosyasında toplar. Dosyayı güvenli bir
          yerde saklayın: şifre özetlerini içerir, ama şifrelerin kendisini içermez.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-secondary text-xs" onClick={exportAllAccounts}>
            <Download size={14} /> Tüm hesapları indir
          </button>
          <button className="btn-secondary text-xs" onClick={() => vaultRef.current?.click()}>
            <Upload size={14} /> Hesap yedeğini yükle
          </button>
          <input
            ref={vaultRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              event.target.value = ''
              if (file) void importAllAccounts(file)
            }}
          />
        </div>
        <label className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-slate-600">
          <input
            type="checkbox"
            className="mt-0.5"
            checked={replaceVault}
            onChange={(e) => setReplaceVault(e.target.checked)}
          />
          <span>
            Dosyadaki hesaplarla değiştir. İşaretlenmezse birleştirilir: mevcut şifreler korunur, daha çok XP biriktiren veri
            tutulur.
          </span>
        </label>
        {vaultMsg && <p role="status" className="mt-2 text-xs font-semibold text-emerald-700">{vaultMsg}</p>}
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold"><Shield size={15} /> Gizlilik ve verileriniz</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Bu sürümde öğrenme verileri bu cihazın tarayıcı deposunda (localStorage) saklanır ve hesabınıza bağlıdır. İsterseniz bunları
          Dropbox, OneDrive veya Google Drive klasöründeki bir JSON dosyasına da yazdırabilirsiniz; dosya sizin bulut hesabınızda
          kalır. Şifreler
          PBKDF2-SHA256 ile özetlenir; düz metin şifre saklanmaz. Verilerinizi JSON olarak indirebilir, başka bir cihazda aynı hesaba
          yükleyebilir veya hesabınızı silebilirsiniz. Sunucu tarafı bir kullanıcı veritabanı yoktur; cihaz değiştirirken yedeği kendiniz
          taşırsınız.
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

        </div>
      </details>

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
