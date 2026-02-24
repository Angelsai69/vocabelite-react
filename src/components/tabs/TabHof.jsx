import { useState } from 'react'
import { LEADERBOARD } from '../../data'
import s  from './TabHof.module.css'
import sh from './shared.module.css'

const FILTERS = ['This Week','All Time','Friends','My Class']

export default function TabHof() {
  const [filter, setFilter] = useState(0)
  const [copied, setCopied] = useState(false)

  function share() {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerGold}`}>
        <span className={sh.bannerIcon}>🏆</span>
        <div>
          <div className={sh.bannerTitle}>Hall of Fame — Top readers this week</div>
          <div className={sh.bannerText}>Could you be next? Keep your streak going to climb the leaderboard!</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrGold}`}>
          <div className={sh.shLeft}><span className={sh.shIcon}>🏆</span><div><div className={sh.shTitle}>Hall of Fame</div><div className={sh.shSub}>Top readers this week — could you be next?</div></div></div>
        </div>

        <div className={s.filters}>
          {FILTERS.map((f,i) => (
            <button key={i} className={`${s.fBtn} ${filter===i ? s.fActive : ''}`} onClick={() => setFilter(i)}>{f}</button>
          ))}
        </div>

        <div className={s.leaderboard}>
          {LEADERBOARD.map(row => (
            <div key={row.id} className={`${s.row} ${row.you ? s.rowYou : ''}`}>
              <div className={s.rank}>{row.rank}</div>
              <div className={s.av} style={{ background: row.you ? 'var(--o20)' : '#E5F9F9' }}>{row.avatar}</div>
              <div className={s.info}>
                <div className={s.name}>{row.name}</div>
                <div className={s.detail}>{row.grade} · {row.words} words · Ch. {row.chapter}</div>
              </div>
              <div className={s.xp}>{row.xp.toLocaleString()}</div>
            </div>
          ))}
        </div>

        <div className={s.actions}>
          <button className={s.btnInvite}>📣 Invite Friends</button>
          <button className={s.btnShare}  onClick={share}>{copied ? '✅ Copied!' : '📤 Share My Score'}</button>
        </div>
      </div>
    </div>
  )
}
