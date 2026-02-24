import { useState } from 'react'
import sh from './shared.module.css'
import s  from './TabProfile.module.css'

const SETTINGS = [
  ['📚','Book Series',"Charlotte's Web"],
  ['🎓','Grade Level','Grade 3'],
  ['🔔','Notifications','On'],
  ['🎵','Sound Effects','On'],
  ['🌙','Dark Mode','Off'],
]

export default function TabProfile({ user }) {
  const [settings, setSettings] = useState(
    Object.fromEntries(SETTINGS.map(([,k,v]) => [k,v]))
  )
  const [editing, setEditing] = useState(null)

  function toggle(k) {
    setSettings(prev => ({
      ...prev,
      [k]: prev[k] === 'On' ? 'Off' : prev[k] === 'Off' ? 'On' : prev[k]
    }))
  }

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerPurple}`}>
        <span className={sh.bannerIcon}>⚙️</span>
        <div>
          <div className={sh.bannerTitle}>Profile & Settings</div>
          <div className={sh.bannerText}>Customise your avatar, notifications, and preferences.</div>
        </div>
      </div>
      <div className={sh.card} style={{overflow:'hidden'}}>
        <div className={s.header}>
          <div className={s.av}>🐯</div>
          <div className={s.name}>{user?.name || 'Alex M.'}</div>
          <div className={s.sub}>{user?.grade || 'Grade 3'} · 5,120 XP · 🔥 21 day streak</div>
        </div>
        {SETTINGS.map(([icon,label]) => (
          <div key={label} className={s.row} onClick={() => toggle(label)}>
            <span style={{fontSize:18}}>{icon}</span>
            <span className={s.rowLabel}>{label}</span>
            <span className={s.rowVal}>{settings[label]}</span>
            <span className={s.arrow}>›</span>
          </div>
        ))}
        <div style={{padding:'16px 20px'}}>
          <button className={s.signOutBtn}>Sign Out</button>
        </div>
      </div>
    </div>
  )
}
