import { useState } from 'react'
import s  from './TabOnboard.module.css'
import sh from './shared.module.css'

const GRADES  = [['🐣','Grade 1'],['🐥','Grade 2'],['🦊','Grade 3'],['🦁','Grade 4'],['🦋','Grade 5'],['🦅','Grade 6'],['🌙','Grade 7'],['🚀','Grade 8+']]
const BOOKS   = [['🕷️',"Charlotte's Web",'E.B. White'],['🧙‍♂️','Harry Potter','J.K. Rowling'],['🦁','Narnia','C.S. Lewis'],['🏕️','Hatchet','Gary Paulsen'],['🌳','The Giver','Lois Lowry'],['🐉','Eragon','C. Paolini']]

export default function TabOnboard({ onDone }) {
  const [grade, setGrade] = useState(0)
  const [book,  setBook]  = useState(0)

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerOrange}`}>
        <span className={sh.bannerIcon}>👋</span>
        <div>
          <div className={sh.bannerTitle}>Welcome! Set up your personalised adventure</div>
          <div className={sh.bannerText}>Choose your grade level and favourite book series — the AI will tailor your vocabulary words and story chapters just for you.</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={s.hero}>
          <div style={{ fontSize:52,marginBottom:10 }}>🌟</div>
          <h2>What grade are you in?</h2>
          <p>We'll personalise your words and stories just for you</p>
        </div>
        <div className={s.body}>
          <div className={s.label}>Choose your grade</div>
          <div className={s.gradeGrid}>
            {GRADES.map(([emoji,name],i) => (
              <div key={i} className={`${s.chip} ${grade===i ? s.chipActive : ''}`} onClick={() => setGrade(i)}>
                <span className={s.chipEmoji}>{emoji}</span>
                <span className={s.chipLabel}>{name}</span>
              </div>
            ))}
          </div>
          <div className={s.label}>Pick your favourite books</div>
          <div className={s.bookScrollWrap}>
            <div className={s.bookScroll}>
              {BOOKS.map(([emoji,name,auth],i) => (
                <div key={i} className={`${s.bookCard} ${book===i ? s.bookActive : ''}`} onClick={() => setBook(i)}>
                  <span className={s.bookEmoji}>{emoji}</span>
                  <div className={s.bookName}>{name}</div>
                  <div className={s.bookAuth}>{auth}</div>
                </div>
              ))}
            </div>
          </div>
          <button className={s.cta} onClick={onDone}>Let's Go! 🚀</button>
        </div>
      </div>
    </div>
  )
}
