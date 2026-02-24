import { useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import HomeNav from '../components/HomeNav'
import s from './Home.module.css'

const FEATURES = [
  { icon:'🧠', cls:'fi-o', title:'Adaptive AI Vocabulary',    desc:'Words selected from grade-level lists, adjusted in real-time based on your performance.', tag:'AI-Powered',    tc:'ft-o' },
  { icon:'✍️', cls:'fi-c', title:'Author Style Transfer',     desc:'Stories mimic the voice of your chosen author — E.B. White, Rowling, Lewis, and more.',  tag:'Storytelling',   tc:'ft-c' },
  { icon:'🌍', cls:'fi-m', title:'Student-Driven Novel',      desc:"Chapter votes shape a living, community-built AI novel. You're a co-author.",             tag:'Community',      tc:'ft-b' },
  { icon:'🔥', cls:'fi-p', title:'Streaks & XP',              desc:'Daily streaks, badge unlocks, and shooting-star celebrations keep kids coming back.',      tag:'Gamification',   tc:'ft-p' },
  { icon:'🏆', cls:'fi-b', title:'Hall of Fame',               desc:'Weekly leaderboards, friend challenges, and shareable achievements.',                     tag:'Social',         tc:'ft-g' },
  { icon:'👂', cls:'fi-g', title:'AI Voice Pronunciation',    desc:'Every vocab card has AI-generated audio so students hear words pronounced correctly.',      tag:'Audio-First',    tc:'ft-c' },
]
const STEPS = [
  { sc:'sc1', icon:'📚', title:'Pick Your World',    desc:'Choose grade & favourite books for personalized content' },
  { sc:'sc2', icon:'🃏', title:'Vocab Cards',         desc:'5–12 AI flashcards with audio, definitions & examples' },
  { sc:'sc3', icon:'✍️', title:'Story Chapter',       desc:'AI writes a chapter using new words in your author\'s style' },
  { sc:'sc4', icon:'❓', title:'Quick Quiz',           desc:'Context-based questions with XP rewards' },
  { sc:'sc5', icon:'🌟', title:'Shape the Novel',      desc:'Vote on plot twists — build a community-wide AI novel' },
]

export default function Home({ openAuth, user }) {
  const navigate  = useNavigate()
  const pupilL    = useRef(null)
  const pupilR    = useRef(null)

  useEffect(() => {
    const handleMouse = e => {
      [pupilL, pupilR].forEach(ref => {
        const p = ref.current; if (!p) return
        const r = p.getBoundingClientRect()
        const dx = (e.clientX - r.left - r.width/2)  / window.innerWidth  * 4
        const dy = (e.clientY - r.top  - r.height/2) / window.innerHeight * 4
        p.style.transform = `translate(${dx}px,${dy}px)`
      })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  function handleCTA() {
    if (user) navigate('/app')
    else openAuth('signup')
  }

  return (
    <div className={s.page}>
      <HomeNav onOpenAuth={openAuth} />

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.blob1} />
        <div className={s.blob2} />
        <div className={`${s.heroInner} container`}>
          <div className={s.badge}>✨ AI-Powered · Duolingo-Level Engagement</div>
          <h1 className={s.heroTitle}>Words Come<br /><span className={s.accent}>Alive Here!</span></h1>
          <p className={s.heroSub}>Children learn vocabulary through AI-generated stories styled like their favourite books — then shape the story themselves.</p>

          {/* Mascot */}
          <div className={s.mascotWrap}>
            <div className={s.mascotStage}>
              <div className={`${s.mStat} ${s.ms1}`}><span>📚</span><div><div className={s.msVal}>1,240</div><div className={s.msLbl}>Words Learned</div></div></div>
              <div className={`${s.mStat} ${s.ms2}`}><span>🔥</span><div><div className={s.msVal}>21 days</div><div className={s.msLbl}>Streak</div></div></div>
              <div className={`${s.mStat} ${s.ms3}`}><span>✨</span><div><div className={s.msVal}>48 Ch.</div><div className={s.msLbl}>Stories</div></div></div>

              <div className={s.owlWrap}>
                <div className={s.speechBubble}>Hi! Ready to learn? 🎉</div>
                <div className={s.owl}>
                  <div className={s.owlCap} />
                  <div className={s.owlHead}>
                    <div className={s.owlEarL} /><div className={s.owlEarR} />
                    <div className={s.owlEyeL}><div className={s.owlPupil} ref={pupilL} id="pupilL" /></div>
                    <div className={s.owlEyeR}><div className={s.owlPupil} ref={pupilR} id="pupilR" /></div>
                    <div className={s.owlBeak} />
                  </div>
                  <div className={s.owlBody}>
                    <div className={s.owlWingL} /><div className={s.owlWingR} />
                    <div className={s.owlTummy} />
                    <div className={s.owlFeet}><div className={s.owlFoot} /><div className={s.owlFoot} /></div>
                  </div>
                </div>
              </div>
              <div className={s.stageBooks}>
                {['#FF7336','#8850F0','#35C3C3','#F4D06A','#35D234','#FFAE84','#4C4AF5','#FFC9A8'].map((c,i) => (
                  <div key={i} className={s.sbook} style={{ height:[52,40,60,44,48,38,56,42][i], background:c }} />
                ))}
              </div>
            </div>
          </div>

          <div className={s.ctaWrap}>
            <button className={s.btnPrimary} onClick={handleCTA}>Start Learning Free →</button>
            <div className={s.ctaNote}>No credit card needed · <span>Free forever for students</span></div>
          </div>
        </div>

        <div className={s.trustBar}>
          <div className={s.ti}><span>🏫</span> 500+ classrooms</div>
          <div className={s.tiDiv} />
          <div className={s.ti}><span>⭐</span> 4.9 / 5 by parents</div>
          <div className={s.tiDiv} />
          <div className={s.ti}><span>📖</span> Common Core aligned</div>
          <div className={s.tiDiv} />
          <div className={s.ti}><span>🛡️</span> COPPA compliant</div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={s.howSection} id="how">
        <div className="container">
          <div className={s.eyebrow}>The Journey</div>
          <h2 className={s.secTitle}>From Word to Story in Five Steps</h2>
          <p className={s.secSub}>Each session is a mini-adventure — never the same twice</p>
          <div className={s.stepsGrid}>
            {STEPS.map((st,i) => (
              <div key={i} className={s.stepItem}>
                <div className={`${s.stepCircle} ${s[st.sc]}`}>{st.icon}</div>
                <div className={s.stepTitle}>{st.title}</div>
                <div className={s.stepDesc}>{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={s.featSection} id="features">
        <div className="container">
          <div className={s.eyebrow}>Why It Works</div>
          <h2 className={s.secTitle}>Built for Real Engagement</h2>
          <p className={s.secSub}>Learning science meets product design</p>
          <div className={s.featGrid}>
            {FEATURES.map((f,i) => (
              <div key={i} className={s.featCard}>
                <div className={`${s.featIcon} ${s[f.cls]}`}>{f.icon}</div>
                <div className={s.featTitle}>{f.title}</div>
                <div className={s.featDesc}>{f.desc}</div>
                <span className={`${s.featTag} ${s[f.tc]}`}>{f.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={s.footer}>
        <div className={s.footerLogo}>📖 VocabElite</div>
        <div className={s.footerSub}>
          © 2025 VocabElite Inc. ·{' '}
          <Link to="/about">About Us</Link> ·{' '}
          <Link to="/privacy">Privacy</Link> ·{' '}
          <Link to="/terms">Terms</Link> ·{' '}
          <Link to="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  )
}
