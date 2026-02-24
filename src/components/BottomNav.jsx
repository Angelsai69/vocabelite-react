import s from './BottomNav.module.css'

const TABS = [
  { id:'home',     icon:'🏠',  label:'Home'        },
  { id:'progress', icon:'📈',  label:'Progress'    },
  { id:'buddies',  icon:'👥',  label:'Buddies'     },
  { id:'hof',      icon:'🏆',  label:'Hall of Fame'},
  { id:'feeds',    icon:'📣',  label:'Feeds'       },
  { id:'profile',  icon:'⚙️', label:'Profile'     },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className={s.nav}>
      {TABS.map(t => (
        <button
          key={t.id}
          className={`${s.item} ${active === t.id ? s.active : ''}`}
          onClick={() => onChange(t.id)}
        >
          <span className={s.icon}>{t.icon}</span>
          <span className={s.label}>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
