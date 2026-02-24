import { useNavigate } from 'react-router-dom'
import s from './StaticPage.module.css'

export default function StaticLayout({ emoji, title, navColor = 'var(--o100)', children }) {
  const navigate = useNavigate()
  return (
    <div className={s.page}>
      <nav className={s.nav} style={{ background: navColor }}>
        <div className={s.navTitle}>{emoji} {title}</div>
        <button className={s.backBtn} onClick={() => navigate(-1)}>← Back</button>
      </nav>
      <div className={s.body}>{children}</div>
    </div>
  )
}
