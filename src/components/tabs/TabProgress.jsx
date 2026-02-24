import { useMemo } from 'react'
import { KNOWN_WORDS, WEAK_WORDS, ACHIEVEMENTS, CHAPTERS } from '../../data'
import s  from './TabProgress.module.css'
import sh from './shared.module.css'

const DAYS = ['M','T','W','T','F','S','S']

export default function TabProgress({ xp }) {
  const streakDays = useMemo(() => Array.from({length:30},(_,i) => ({
    label: DAYS[i%7],
    status: i===29 ? 'today' : i>=9 ? 'done' : 'miss'
  })), [])

  return (
    <div>
      <div className={`${sh.banner}`} style={{background:'#E8EAFF',border:'1.5px solid rgba(76,74,245,.25)'}}>
        <span className={sh.bannerIcon}>📈</span>
        <div>
          <div className={sh.bannerTitle}>Your Learning Journey at a Glance</div>
          <div className={sh.bannerText}>Track every word, spot your weak spots, and celebrate your achievements!</div>
        </div>
      </div>
      <div className={sh.card} style={{overflow:'hidden'}}>
        {/* Profile header */}
        <div className={s.header}>
          <div className={s.left}>
            <div className={s.avatar}>🐯</div>
            <div>
              <div className={s.name}>Alex M.</div>
              <div className={s.grade}>Grade 3 · Charlotte's Web</div>
            </div>
          </div>
          <div>
            <div className={s.xpVal}>{xp.toLocaleString()} XP</div>
            <div className={s.xpLbl}>Level 7 · 880 to next</div>
            <div className={s.xpTrack}><div className={s.xpFill} style={{width:'85%'}} /></div>
          </div>
        </div>

        {/* Stats */}
        <div className={s.stats}>
          {[['📚','180','Words Learned'],['🔥','21','Day Streak'],['📖','9','Chapters Read'],['⭐','94%','Quiz Avg.']].map(([icon,val,lbl])=>(
            <div key={lbl} className={s.stat}>
              <span className={s.statIcon}>{icon}</span>
              <div className={s.statVal}>{val}</div>
              <div className={s.statLbl}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Streak calendar */}
        <div className={s.section}>
          <div className={s.sectionTitle}>🔥 Day Streak Calendar <span className={s.badge}>21 days active</span></div>
          <div className={s.calRow}>
            {streakDays.map((d,i) => (
              <div key={i} className={`${s.calDay} ${s['sd_'+d.status]}`} title={d.status} style={{color: d.status==='miss' ? 'var(--hurricane)' : 'white', fontSize:'clamp(8px,1vw,10px)', fontWeight:700}}>
                {d.label}
              </div>
            ))}
          </div>
        </div>

        {/* Known words */}
        <div className={s.section}>
          <div className={s.sectionTitle}>✅ Words I Know <span className={s.badge}>{KNOWN_WORDS.length} mastered</span></div>
          <div className={s.wordList}>
            {KNOWN_WORDS.map(w => (
              <div key={w} className={`${s.pill} ${s.pillKnown}`}><div className={`${s.dot} ${s.dotK}`}/>{w}</div>
            ))}
          </div>
        </div>

        {/* Weak words */}
        <div className={s.section}>
          <div className={s.sectionTitle}>⚠️ Words to Review <span className={s.badge} style={{background:'#FFECE5',color:'#C04010'}}>{WEAK_WORDS.length} weak</span></div>
          <div className={s.wordList}>
            {WEAK_WORDS.map(w => (
              <div key={w} className={`${s.pill} ${s.pillWeak}`}><div className={`${s.dot} ${s.dotW}`}/>{w}</div>
            ))}
          </div>
        </div>

        {/* Chapters */}
        <div className={s.section}>
          <div className={s.sectionTitle}>📖 Chapters Progress</div>
          {CHAPTERS.map(ch => (
            <div key={ch.id} className={s.chRow}>
              <span style={{fontSize:22,flexShrink:0}}>{ch.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:'clamp(13px,1.6vw,15px)',fontWeight:700,color:'var(--asphalt)'}}>{ch.name}</div>
                <div style={{fontSize:11,color:'var(--hurricane)',fontWeight:600,marginTop:2}}>{ch.meta}</div>
              </div>
              <span className={`${s.chBadge} ${s['cb_'+ch.status]}`}>
                {ch.status==='active' ? 'In Progress' : ch.status==='done' ? '✓ Complete' : '🔒 Locked'}
              </span>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className={`${s.section} ${s.sectionLast}`}>
          <div className={s.sectionTitle}>🏅 Achievements</div>
          <div className={s.achGrid}>
            {ACHIEVEMENTS.map((a,i) => (
              <div key={i} className={`${s.ach} ${a.earned ? s.achEarned : ''}`}>
                <span className={s.achIcon}>{a.icon}</span>
                <div className={s.achName}>{a.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
