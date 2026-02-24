import { Link } from 'react-router-dom'
import s from './HomeNav.module.css'

export default function HomeNav({ onOpenAuth }) {
  return (
    <nav className={s.nav}>
      <div className={s.logo}>📖 VocabElite</div>
      <div className={s.center}>
        <a href="#how">How It Works</a>
        <a href="#features">Features</a>
        <Link to="/about">About</Link>
      </div>
      <div className={s.actions}>
        <button className={s.ghost} onClick={() => onOpenAuth('signin')}>Sign in</button>
        <button className={s.solid} onClick={() => onOpenAuth('signup')}>Start Free →</button>
      </div>
    </nav>
  )
}
