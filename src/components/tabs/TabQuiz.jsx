import { useState, useEffect } from 'react'
import { QUIZ_QUESTIONS } from '../../data'
import s  from './TabQuiz.module.css'
import sh from './shared.module.css'

export default function TabQuiz({ quizState, onStart, onDone }) {
  const [qIdx,     setQIdx]    = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score,    setScore]   = useState(0)
  const [earnedXp, setEarnedXp]= useState(0)

  // Reset when phase goes active
  useEffect(() => {
    if (quizState.phase === 'active') {
      setQIdx(0); setSelected(null); setAnswered(false); setScore(0); setEarnedXp(0)
    }
  }, [quizState.phase])

  if (quizState.phase === 'idle' || !quizState.phase) return (
    <div>
      <div className={`${sh.banner} ${sh.bannerGreen}`}>
        <span className={sh.bannerIcon}>❓</span>
        <div>
          <div className={sh.bannerTitle}>Ready to test your knowledge?</div>
          <div className={sh.bannerText}>Answer {QUIZ_QUESTIONS.length} questions and earn XP. You've got this!</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrGreen}`}>
          <div className={sh.shLeft}><span className={sh.shIcon}>❓</span><div><div className={sh.shTitle}>Quick Quiz</div><div className={sh.shSub}>{QUIZ_QUESTIONS.length} questions · XP rewards</div></div></div>
        </div>
        <div style={{ padding:40, textAlign:'center' }}>
          <div style={{ fontSize:56,marginBottom:16 }}>🎯</div>
          <div style={{ fontWeight:700,fontSize:18,color:'var(--asphalt)',marginBottom:8 }}>Ready to test yourself?</div>
          <div style={{ color:'var(--hurricane)',marginBottom:24,fontSize:14 }}>Complete vocabulary cards first, then take the quiz!</div>
          <button className={s.startBtn} onClick={onStart}>Start Quiz 🚀</button>
        </div>
      </div>
    </div>
  )

  if (quizState.phase === 'done') return (
    <div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrGreen}`}>
          <div className={sh.shLeft}><span className={sh.shIcon}>🏆</span><div><div className={sh.shTitle}>Quiz Complete!</div><div className={sh.shSub}>Amazing work!</div></div></div>
        </div>
        <div style={{ padding:'clamp(24px,5vw,40px)', textAlign:'center' }}>
          <div style={{ fontSize:'clamp(56px,12vw,80px)',fontWeight:800,color:'var(--o100)',lineHeight:1 }}>{quizState.earnedXp || earnedXp}</div>
          <div style={{ fontSize:16,color:'var(--flint)',fontWeight:600,marginTop:4,marginBottom:20 }}>XP Earned!</div>
          <div style={{ display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap',marginBottom:28 }}>
            <div style={{ background:'var(--cream)',borderRadius:var(--rsm||14),padding:'12px 20px',border:'1.5px solid var(--border)' }}>
              <div style={{ fontSize:22,marginBottom:4 }}>✅</div>
              <div style={{ fontWeight:800,color:'var(--asphalt)',fontSize:20 }}>{quizState.score ?? score}/{QUIZ_QUESTIONS.length}</div>
              <div style={{ fontSize:11,color:'var(--hurricane)',fontWeight:700 }}>CORRECT</div>
            </div>
            <div style={{ background:'rgba(53,210,52,.08)',borderRadius:14,padding:'12px 20px',border:'1.5px solid rgba(53,210,52,.3)' }}>
              <div style={{ fontSize:22,marginBottom:4 }}>🎯</div>
              <div style={{ fontWeight:800,color:'var(--green)',fontSize:20 }}>{Math.round(((quizState.score ?? score)/QUIZ_QUESTIONS.length)*100)}%</div>
              <div style={{ fontSize:11,color:'var(--hurricane)',fontWeight:700 }}>ACCURACY</div>
            </div>
          </div>
          <button className={s.startBtn} onClick={onStart}>Try Again 🔄</button>
        </div>
      </div>
    </div>
  )

  // Active quiz
  const q = QUIZ_QUESTIONS[qIdx]
  function pick(i) {
    if (answered) return
    setSelected(i)
    setAnswered(true)
    const correct = i === q.correct
    if (correct) {
      setScore(sc => sc + 1)
      setEarnedXp(xp => xp + q.xp)
    }
    setTimeout(() => {
      if (qIdx < QUIZ_QUESTIONS.length - 1) {
        setQIdx(qi => qi + 1); setSelected(null); setAnswered(false)
      } else {
        const finalScore  = score + (correct ? 1 : 0)
        const finalXp     = earnedXp + (correct ? q.xp : 0)
        onDone(finalScore, finalXp)
      }
    }, 900)
  }

  const prog = ((qIdx) / QUIZ_QUESTIONS.length * 100)

  return (
    <div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrGreen}`}>
          <div className={sh.shLeft}><span className={sh.shIcon}>❓</span><div><div className={sh.shTitle}>Quick Quiz</div></div></div>
          <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4,flex:1}}>
            <div style={{display:'flex',justifyContent:'space-between',width:'100%',maxWidth:200}}>
              <span className={sh.shSub}>Q{qIdx+1}/{QUIZ_QUESTIONS.length}</span>
              <span style={{background:'rgba(255,255,255,.2)',color:'white',borderRadius:100,padding:'2px 10px',fontSize:11,fontWeight:700}}>+{q.xp} XP</span>
            </div>
            <div style={{width:'100%',maxWidth:200,height:7,background:'rgba(255,255,255,.3)',borderRadius:100,overflow:'hidden'}}>
              <div style={{height:'100%',background:'white',borderRadius:100,transition:'width .5s ease',width:`${prog}%`}} />
            </div>
          </div>
        </div>

        <div className={s.body}>
          <div className={s.question}>
            <div className={s.qInstr}>{q.instruction}</div>
            <div className={s.qText}>{q.question}</div>
          </div>
          <div className={s.opts}>
            {q.options.map((opt,i) => {
              let cls = s.opt
              if (answered && i === q.correct)  cls += ` ${s.correct}`
              else if (answered && i === selected && i !== q.correct) cls += ` ${s.wrong}`
              else if (answered) cls += ` ${s.disabled}`
              return <button key={i} className={cls} onClick={() => pick(i)}>{opt}</button>
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
