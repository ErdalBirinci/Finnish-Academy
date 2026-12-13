import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { useAcademy } from './lib/store'
import { seedDemoAccounts } from './lib/storage'
import { loadContent } from './lib/content'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import DailySession from './pages/DailySession'
import LearningPath from './pages/LearningPath'
import Puhekieli from './pages/Puhekieli'
import Cases from './pages/Cases'
import CaseDrills from './pages/CaseDrills'
import VerbDrills from './pages/VerbDrills'
import Certificate from './pages/Certificate'
import Grammar from './pages/Grammar'
import GrammarLesson from './pages/GrammarLesson'
import Vocabulary from './pages/Vocabulary'
import Listening from './pages/Listening'
import Pronunciation from './pages/Pronunciation'
import MistakeNotebook from './pages/MistakeNotebook'
import Reading from './pages/Reading'
import Speaking from './pages/Speaking'
import Writing from './pages/Writing'
import YKI from './pages/YKI'
import Citizenship from './pages/Citizenship'
import Tutor from './pages/Tutor'
import ProgressPage from './pages/Progress'
import SettingsPage from './pages/Settings'
import Admin from './pages/Admin'
import { AppLock } from './components/AppLock'
import { lockConfig, markSessionUnlocked, clearSessionUnlock, sessionUnlocked } from './lib/applock'

export default function App() {
  const { account, ready, logout } = useAcademy()
  const [, refreshLock] = useState(0)

  useEffect(() => {
    void seedDemoAccounts()
    void loadContent()
  }, [])

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-snow">
        <p className="text-sm font-semibold text-finland-700">Yükleniyor…</p>
      </div>
    )
  }

  if (!account) return <Auth />

  // PIN kilidi açıksa ve bu sekmede açılmadıysa uygulamayı gösterme.
  if (lockConfig(account.email).enabled && !sessionUnlocked(account.email)) {
    return (
      <AppLock
        email={account.email}
        onUnlock={() => {
          markSessionUnlocked(account.email)
          refreshLock((n) => n + 1)
        }}
        onLogout={() => {
          clearSessionUnlock(account.email)
          logout()
        }}
      />
    )
  }

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/gunluk" element={<DailySession />} />
          <Route path="/yol" element={<LearningPath />} />
          <Route path="/dilbilgisi" element={<Grammar />} />
          <Route path="/dilbilgisi/:id" element={<GrammarLesson />} />
          <Route path="/hal-ekleri" element={<Cases />} />
          <Route path="/hallinnat" element={<CaseDrills />} />
          <Route path="/fiil-cekimleri" element={<VerbDrills />} />
          <Route path="/kelime" element={<Vocabulary />} />
          <Route path="/dinleme" element={<Listening />} />
          <Route path="/telaffuz" element={<Pronunciation />} />
          <Route path="/hata-defteri" element={<MistakeNotebook />} />
          <Route path="/okuma" element={<Reading />} />
          <Route path="/konusma" element={<Speaking />} />
          <Route path="/puhekieli" element={<Puhekieli />} />
          <Route path="/yazma" element={<Writing />} />
          <Route path="/yki" element={<YKI />} />
          <Route path="/vatandaslik" element={<Citizenship />} />
          <Route path="/ogretmen" element={<Tutor />} />
          <Route path="/ilerleme" element={<ProgressPage />} />
          <Route path="/sertifika" element={<Certificate />} />
          <Route path="/ayarlar" element={<SettingsPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  )
}
