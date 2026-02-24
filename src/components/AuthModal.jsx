import { useState } from 'react'
import s from './AuthModal.module.css'

export default function AuthModal({ tab, setTab, onClose, onSuccess, showSuccess }) {
  const [loading, setLoading] = useState(false)
  const [fields, setFields]   = useState({ firstName:'', lastName:'', email:'', password:'' })

  function handleOverlay(e) { if (e.target === e.currentTarget) onClose() }

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); onSuccess() }, 1000)
  }

  function handleSocial(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); onSuccess() }, 1200)
  }

  if (showSuccess) return (
    <div className={s.overlay} onClick={handleOverlay}>
      <div className={s.modal} style={{ textAlign: 'center', padding: 'clamp(40px,6vw,60px) clamp(24px,4vw,40px)' }}>
        <div style={{ fontSize: 64, marginBottom: 16, animation: 'authPop .5s cubic-bezier(.34,1.56,.64,1) both' }}>🎉</div>
        <div className={s.successTitle}>You're in!</div>
        <div className={s.successSub}>Welcome to VocabElite. Let's start your first adventure!</div>
        <button className={s.successBtn} onClick={onClose}>
          Start Learning 🚀
        </button>
      </div>
    </div>
  )

  const isSignup = tab === 'signup'
  return (
    <div className={s.overlay} onClick={handleOverlay}>
      <div className={s.modal}>
        {/* Header */}
        <div className={s.header}>
          <button className={s.closeBtn} onClick={onClose} aria-label="Close">✕</button>
          <div className={s.headerEmoji}>{isSignup ? '🌟' : '👋'}</div>
          <div className={s.headerTitle}>{isSignup ? 'Create your free account' : 'Welcome back!'}</div>
          <div className={s.headerSub}>{isSignup ? 'Start your vocabulary adventure today' : 'Sign in to continue your learning journey'}</div>
        </div>

        {/* Tabs */}
        <div className={s.tabs}>
          <button className={`${s.tabBtn} ${isSignup ? s.tabActive : ''}`} onClick={() => setTab('signup')}>Sign Up Free</button>
          <button className={`${s.tabBtn} ${!isSignup ? s.tabActive : ''}`} onClick={() => setTab('signin')}>Sign In</button>
        </div>

        {/* Form body */}
        <div className={s.body}>
          {/* Social */}
          <div className={s.socialRow}>
            <button className={s.socialBtn} onClick={handleSocial} disabled={loading}>🔍 Google</button>
            <button className={s.socialBtnDark} onClick={handleSocial} disabled={loading}>🍎 Apple</button>
          </div>
          <div className={s.divider}><span>OR</span></div>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div className={s.nameRow}>
                <Field label="First Name" placeholder="Alex" value={fields.firstName}
                  onChange={v => setFields(f => ({...f, firstName: v}))} />
                <Field label="Last Name" placeholder="Smith" value={fields.lastName}
                  onChange={v => setFields(f => ({...f, lastName: v}))} />
              </div>
            )}
            <Field label="Email" type="email" placeholder={isSignup ? 'alex@school.edu' : 'your@email.com'}
              value={fields.email} onChange={v => setFields(f => ({...f, email: v}))} />
            <Field label="Password" type="password"
              placeholder={isSignup ? 'Create a password' : 'Your password'}
              value={fields.password} onChange={v => setFields(f => ({...f, password: v}))} />

            {!isSignup && (
              <div style={{ textAlign:'right', marginBottom:18 }}>
                <a href="#" style={{ fontSize:12, color:'var(--o100)', fontWeight:700 }}>Forgot password?</a>
              </div>
            )}

            <button className={s.submitBtn} type="submit" disabled={loading}>
              {loading
                ? <span style={{display:'inline-block',animation:'spin .6s linear infinite'}}>⏳</span>
                : isSignup ? 'Create Free Account 🚀' : 'Sign In →'}
            </button>
          </form>

          {!isSignup && (
            <p className={s.switchText}>
              No account?{' '}
              <button className={s.switchLink} onClick={() => setTab('signup')}>Sign up free</button>
            </p>
          )}
          {isSignup && (
            <p className={s.legalText}>
              COPPA compliant · Safe for children ·{' '}
              <a href="/terms" style={{ color:'var(--o100)', fontWeight:700 }}>Terms</a>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, type='text', placeholder, value, onChange }) {
  const [focus, setFocus] = useState(false)
  return (
    <div style={{ marginBottom: 10 }}>
      <label style={{ fontSize:11, fontWeight:800, color:'var(--hurricane)', textTransform:'uppercase', letterSpacing:1, display:'block', marginBottom:5 }}>{label}</label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width:'100%', background:'var(--cream)',
          border: `2px solid ${focus ? 'var(--o100)' : 'var(--border)'}`,
          borderRadius:'var(--rxs)', padding:'11px 14px',
          fontFamily:"'Short Stack',cursive", fontSize:14,
          color:'var(--asphalt)', outline:'none', transition:'border-color .2s',
        }}
      />
    </div>
  )
}
