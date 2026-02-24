import { useState } from 'react'
import { BUDDIES } from '../../data'
import s  from './TabBuddies.module.css'
import sh from './shared.module.css'

const ACTIONS = [['🎁','Send Gift'],['⚔️','Challenge'],['🤝','Team Up'],['📤','Share']]

export default function TabBuddies() {
  const [sent,    setSent]    = useState({})
  const [invited, setInvited] = useState(false)
  const [teamDone,setTeamDone]= useState(false)

  function doAction(key, label) {
    setSent(prev => ({ ...prev, [key]: label }))
    setTimeout(() => setSent(prev => { const n={...prev}; delete n[key]; return n }), 2200)
  }

  function globalAction(label) {
    doAction('global_'+label, label)
  }

  const labels = { 'Send Gift':'🎁 Gift Sent!', 'Challenge':'⚔️ Challenge Sent!', 'Team Up':'🤝 Team Created!', 'Share':'📤 Shared!' }

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerCyan}`}>
        <span className={sh.bannerIcon}>👥</span>
        <div>
          <div className={sh.bannerTitle}>Buddies</div>
          <div className={sh.bannerText}>Challenge friends, send gifts, team up, and share your wins!</div>
        </div>
      </div>
      <div className={sh.card}>
        {/* Header */}
        <div className={s.header}>
          <div>
            <div className={s.hTitle}>Your Buddy Circle</div>
            <div className={s.hSub}>4 active buddies · 2 challenges waiting</div>
          </div>
          <button className={s.addBtn} onClick={() => setInvited(true)}>
            {invited ? '✅ Invite Sent!' : '+ Add Buddy'}
          </button>
        </div>

        {/* Action bar */}
        <div className={s.actionBar}>
          {ACTIONS.map(([icon,label]) => {
            const key = 'global_' + label
            return (
              <button key={label} className={s.actionBtn} onClick={() => globalAction(label)}>
                <span style={{fontSize:20}}>{icon}</span>
                <span>{sent[key] ? labels[label] : label}</span>
              </button>
            )
          })}
        </div>

        {/* Buddy list */}
        {BUDDIES.map(b => (
          <div key={b.id} className={s.buddyRow}>
            <div className={s.avWrap}>
              <div className={s.av}>{b.emoji}</div>
              <div className={`${s.status} ${b.online ? s.online : s.offline}`} />
            </div>
            <div className={s.info}>
              <div className={s.bName}>
                {b.name}
                {b.pending === 'challenge' && <span className={s.tagChallenge}>⚔️ Challenged you!</span>}
                {b.pending === 'gift'      && <span className={s.tagGift}>🎁 Sent a gift!</span>}
              </div>
              <div className={s.bDetail}>{b.grade} · 🔥 {b.streak} streak · {b.xp.toLocaleString()} XP</div>
            </div>
            <button
              className={s.viewBtn}
              onClick={() => doAction('view_'+b.id, 'View')}
            >
              {sent['view_'+b.id] ? '✓ Viewed' : 'View'}
            </button>
          </div>
        ))}

        {/* Team challenge */}
        <div className={s.teamSection}>
          <div className={s.teamTitle}>🤝 Active Team Challenge</div>
          <div className={s.teamCard}>
            <div className={s.teamName}>📚 Team Reading Sprint — 500 words this week</div>
            <div className={s.teamBar}><div className={s.teamFill} style={{width:'72%'}} /></div>
            <div className={s.teamMeta}>360 / 500 words · 2 days left · You + 3 buddies</div>
            <button
              className={s.teamBtn}
              onClick={() => setTeamDone(true)}
            >
              {teamDone ? '🎉 Contributed!' : '+ Add Progress'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
