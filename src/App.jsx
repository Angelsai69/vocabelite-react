import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home        from './pages/Home'
import Demo        from './pages/Demo'
import About       from './pages/About'
import Privacy     from './pages/Privacy'
import Terms       from './pages/Terms'
import Contact     from './pages/Contact'
import AuthModal   from './components/AuthModal'
import StarCanvas  from './components/StarCanvas'

export default function App() {
  const [user, setUser]           = useState(null)          // null = logged out
  const [authOpen, setAuthOpen]   = useState(false)
  const [authTab, setAuthTab]     = useState('signup')      // 'signup' | 'signin'
  const [showSuccess, setShowSuccess] = useState(false)
  const [coins, setCoins]         = useState(840)
  const [streak, setStreak]       = useState(21)
  const [xp, setXp]               = useState(5120)
  const [starBurst, setStarBurst] = useState(false)

  function openAuth(tab = 'signup') {
    setAuthTab(tab)
    setAuthOpen(true)
    setShowSuccess(false)
  }
  function closeAuth() { setAuthOpen(false); setShowSuccess(false) }

  function handleAuthSuccess() {
    setShowSuccess(true)
    setUser({ name: 'Alex M.', grade: 'Grade 3', avatar: '🐯' })
    setStarBurst(true)
    setTimeout(() => setStarBurst(false), 3000)
  }

  function addXp(amount) {
    setXp(prev => prev + amount)
    setCoins(prev => prev + Math.floor(amount / 2))
  }

  const shared = { user, openAuth, addXp, coins, streak, xp }

  return (
    <>
      <StarCanvas active={starBurst} />

      <Routes>
        <Route path="/"        element={<Home {...shared} />} />
        <Route path="/app/*"   element={
          user
            ? <Demo {...shared} />
            : <Navigate to="/" replace />
        } />
        <Route path="/about"   element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms"   element={<Terms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*"        element={<Navigate to="/" replace />} />
      </Routes>

      {authOpen && (
        <AuthModal
          tab={authTab}
          setTab={setAuthTab}
          onClose={closeAuth}
          onSuccess={handleAuthSuccess}
          showSuccess={showSuccess}
        />
      )}
    </>
  )
}
