import { useState } from 'react'
import StaticLayout from './StaticLayout'
import s from './StaticPage.module.css'

const CONTACTS = [['📧','General','hello@vocabelite.com'],['🎓','Schools','schools@vocabelite.com'],['🔒','Privacy','privacy@vocabelite.com'],['🛠️','Support','support@vocabelite.com']]

export default function Contact() {
  const [form, setForm]   = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent]   = useState(false)

  function submit(e) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  return (
    <StaticLayout emoji="✉️" title="Contact Us" navColor="var(--cyan)">
      <div className={s.heroEmoji}>✉️</div>
      <h1 className={s.heroTitle}>Get in Touch</h1>
      <p className={s.heroSub}>We'd love to hear from you — questions, feedback, or partnership requests.</p>

      <div className={s.grid2}>
        {CONTACTS.map(([icon,label,email]) => (
          <div key={label} className={s.contactItem}>
            <div className={s.contactIcon}>{icon}</div>
            <div className={s.contactLabel}>{label}</div>
            <div className={s.contactEmail}>{email}</div>
          </div>
        ))}
      </div>

      <div className={s.card}>
        <h2 className={s.cardTitle} style={{marginBottom:20}}>Send a Message</h2>
        <form onSubmit={submit}>
          <div className={s.formGrid}>
            <div><label className={s.label}>Name</label><input className={s.input} placeholder="Your name" value={form.name} onChange={set('name')} /></div>
            <div><label className={s.label}>Email</label><input className={s.input} type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} /></div>
          </div>
          <div className={s.formRow}><label className={s.label}>Subject</label><input className={s.input} placeholder="How can we help?" value={form.subject} onChange={set('subject')} /></div>
          <div className={s.formRow}><label className={s.label}>Message</label><textarea className={`${s.input} ${s.textarea}`} rows={4} placeholder="Tell us more..." value={form.message} onChange={set('message')} /></div>
          <button className={s.submitBtn} type="submit" style={{ background: sent ? 'var(--green)' : 'var(--cyan)' }}>
            {sent ? '✅ Message Sent!' : 'Send Message →'}
          </button>
        </form>
      </div>
      <div className={s.footer}>📍 1234 Learning Lane, Austin TX 78701 · 📞 (512) 555-0192 · Response time: within 24 hours</div>
    </StaticLayout>
  )
}
