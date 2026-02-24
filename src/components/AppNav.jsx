import { useState } from 'react'
import s from './AppNav.module.css'

export default function AppNav({ coins, streak, missions }) {
  const [ddOpen, setDdOpen] = useState(false)
  const done = missions.filter(m => m.done).length

  return (
    <nav className={s.nav}>
      <div className={s.logo}>📖 VocabElite</div>
      <div className={s.stats}>

        <div className={`${s.pill} ${s.pillStreak}`} title="Day streak">
          <span className={s.pillIcon} style={{ animation:'flickFlame 1.8s ease-in-out infinite' }}>🔥</span>
          <span className={s.pillVal}>{streak}</span>
          <span className={s.pillLbl}>Day Streak</span>
        </div>

        <div className={`${s.pill} ${s.pillCoins}`} title="Coins">
          <span className={s.pillIcon} style={{ animation:'coinFlip 3.5s linear infinite' }}>🪙</span>
          <span className={s.pillVal}>{coins.toLocaleString()}</span>
          <span className={s.pillLbl}>Coins</span>
        </div>

        <div
          className={`${s.pill} ${s.pillMissions}`}
          onClick={e => { e.stopPropagation(); setDdOpen(v => !v) }}
          title="Daily Missions"
        >
          <span className={s.pillIcon}>🎯</span>
          <span className={s.pillLbl}>Missions</span>
          <div className={s.dots}>
            {missions.map((m,i) => (
              <div key={i} className={`${s.dot} ${m.done ? s.dotDone : ''}`} />
            ))}
          </div>

          {ddOpen && (
            <div className={s.dropdown} onClick={e => e.stopPropagation()}>
              <div className={s.ddTitle}>
                🎯 Daily Missions
                <span className={s.ddCount}>{done} / {missions.length} done</span>
              </div>
              {missions.map((m,i) => (
                <div key={i} className={s.mRow}>
                  <div className={`${s.mCheck} ${m.done ? s.mDone : s.mTodo}`}>
                    {m.done ? '✓' : i+1}
                  </div>
                  <div className={s.mInfo}>
                    <div className={s.mName}>{m.name}</div>
                    <div className={s.mBar}>
                      <div className={s.mFill} style={{ width: m.done ? '100%' : `${m.progress}%` }} />
                    </div>
                  </div>
                  <div className={`${s.mXp} ${m.done ? '' : s.mXpPending}`}>+{m.xp} XP</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
