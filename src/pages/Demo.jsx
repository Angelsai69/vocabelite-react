import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AppNav    from '../components/AppNav'
import BottomNav from '../components/BottomNav'
import TabOnboard  from '../components/tabs/TabOnboard'
import TabVocab    from '../components/tabs/TabVocab'
import TabStory    from '../components/tabs/TabStory'
import TabQuiz     from '../components/tabs/TabQuiz'
import TabHof      from '../components/tabs/TabHof'
import TabProgress from '../components/tabs/TabProgress'
import TabBuddies  from '../components/tabs/TabBuddies'
import TabFeeds    from '../components/tabs/TabFeeds'
import TabProfile  from '../components/tabs/TabProfile'
import s from './Demo.module.css'

const MISSIONS = [
  { name:'Learn 5 new words',      xp:20, done:true,  progress:100 },
  { name:'Read a story chapter',   xp:15, done:true,  progress:100 },
  { name:'Score 80%+ on a quiz',   xp:25, done:false, progress:0   },
]

const TOP_TABS = ['onboard','vocab','story','quiz','hof']
const TOP_LABELS = ['🏠 Setup','🃏 Vocab Cards','📖 Story','❓ Quiz','🏆 Hall of Fame']

export default function Demo({ coins, streak, xp, addXp, user, openAuth }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab]     = useState('onboard')
  const [bottomNav, setBottomNav]     = useState('home')
  const [quizState, setQuizState]     = useState({ phase:'idle' })  // idle | countdown | active | done

  // Map bottom nav → tab
  function handleBottomNav(id) {
    setBottomNav(id)
    if (id === 'home')     { navigate('/'); return }
    if (id === 'progress') { setActiveTab('progress'); return }
    if (id === 'buddies')  { setActiveTab('buddies');  return }
    if (id === 'hof')      { setActiveTab('hof');      return }
    if (id === 'feeds')    { setActiveTab('feeds');    return }
    if (id === 'profile')  { setActiveTab('profile');  return }
  }

  function handleTopTab(tab) {
    if (tab === 'quiz') { startQuiz(); return }
    setActiveTab(tab)
    // sync bottom nav
    if (['hof'].includes(tab)) setBottomNav('hof')
    else setBottomNav('')
  }

  function startQuiz() {
    setActiveTab('quiz-cd')
    setQuizState({ phase:'countdown' })
  }

  function onQuizDone(score, earnedXp) {
    addXp(earnedXp)
    setActiveTab('quiz')
    setQuizState({ phase:'done', score, earnedXp })
  }

  const renderTab = () => {
    switch(activeTab) {
      case 'onboard':   return <TabOnboard onDone={() => setActiveTab('vocab')} />
      case 'vocab':     return <TabVocab />
      case 'story':     return <TabStory />
      case 'quiz':      return <TabQuiz quizState={quizState} onStart={startQuiz} onDone={onQuizDone} />
      case 'quiz-cd':   return <QuizCountdown onFinish={() => { setActiveTab('quiz'); setQuizState({phase:'active'}) }} />
      case 'hof':       return <TabHof />
      case 'progress':  return <TabProgress xp={xp} />
      case 'buddies':   return <TabBuddies />
      case 'feeds':     return <TabFeeds />
      case 'profile':   return <TabProfile user={user} />
      default:          return <TabOnboard onDone={() => setActiveTab('vocab')} />
    }
  }

  const topTabIndex = TOP_TABS.indexOf(activeTab)

  return (
    <div className={s.page}>
      <AppNav coins={coins} streak={streak} missions={MISSIONS} />

      <div className={s.wrap}>
        <div className={s.sessionLabel}>Live Session</div>
        <div className={s.sessionTitle}>Your Learning Session</div>
        <div className={s.sessionSub}>Click each tab to move through your session step by step</div>

        <div className={s.tabs}>
          {TOP_TABS.map((t,i) => (
            <button
              key={t}
              className={`${s.tabBtn} ${topTabIndex === i ? s.tabActive : ''}`}
              onClick={() => handleTopTab(t)}
            >
              {TOP_LABELS[i]}
            </button>
          ))}
        </div>

        <div className={s.content}>
          {renderTab()}
        </div>
      </div>

      <BottomNav active={bottomNav} onChange={handleBottomNav} />
    </div>
  )
}

function QuizCountdown({ onFinish }) {
  const [n, setN] = useState(3)
  useEffect(() => {
    if (n === 0) { onFinish(); return }
    const t = setTimeout(() => setN(v => v-1), 900)
    return () => clearTimeout(t)
  }, [n])
  return (
    <div style={{ display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:300,gap:12 }}>
      <div style={{ width:'clamp(160px,25vw,220px)',height:'clamp(160px,25vw,220px)',borderRadius:'50%',border:'6px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center' }}>
        <div key={n} style={{ fontFamily:"'Short Stack',cursive",fontSize:'clamp(80px,20vw,160px)',fontWeight:800,color:'var(--o100)',animation:'cdPop .9s cubic-bezier(.34,1.56,.64,1) both',lineHeight:1 }}>
          {n || '🚀'}
        </div>
      </div>
      <div style={{ fontSize:'clamp(14px,2vw,18px)',color:'var(--flint)',fontWeight:600,marginTop:8 }}>Get ready for your quiz!</div>
    </div>
  )
}
