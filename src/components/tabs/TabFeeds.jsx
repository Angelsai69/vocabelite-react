import { FEED_ITEMS } from '../../data'
import sh from './shared.module.css'
import s  from './TabFeeds.module.css'

export default function TabFeeds() {
  const avatars = ['🦁','🐻','🦊','🐼','🦁']
  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerOrange}`}>
        <span className={sh.bannerIcon}>📣</span>
        <div>
          <div className={sh.bannerTitle}>Community Feeds</div>
          <div className={sh.bannerText}>See what friends and classmates are reading and achieving today!</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={`${sh.secHdr}`} style={{background:'var(--o100)'}}>
          <div className={sh.shLeft}>
            <span className={sh.shIcon}>📣</span>
            <div><div className={sh.shTitle}>What's Happening</div><div className={sh.shSub}>Live activity from your circle</div></div>
          </div>
        </div>
        {FEED_ITEMS.map((f,i) => (
          <div key={i} className={s.row}>
            <div className={s.av}>{avatars[i]}</div>
            <div className={s.text}>{f.text}</div>
            <div className={s.time}>{f.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
