import { useState } from 'react'
import { VOCAB_CARDS } from '../../data'
import s  from './TabVocab.module.css'
import sh from './shared.module.css'

export default function TabVocab() {
  const [idx,      setIdx]      = useState(0)
  const [flipped,  setFlipped]  = useState(false)
  const [known,    setKnown]    = useState(new Set())
  const [speaking, setSpeaking] = useState(false)

  const card = VOCAB_CARDS[idx]

  function speak() {
    setSpeaking(true)
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(card.word)
      u.rate = 0.85
      u.onend = () => setSpeaking(false)
      speechSynthesis.speak(u)
    } else {
      setTimeout(() => setSpeaking(false), 600)
    }
  }

  function gotIt() {
    setKnown(prev => new Set([...prev, card.id]))
    next()
  }

  function next() { if (idx < VOCAB_CARDS.length - 1) { setIdx(i => i+1); setFlipped(false) } }
  function prev() { if (idx > 0) { setIdx(i => i-1); setFlipped(false) } }

  const prog = ((idx+1) / VOCAB_CARDS.length * 100).toFixed(0)

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerCyan}`}>
        <span className={sh.bannerIcon}>🃏</span>
        <div>
          <div className={sh.bannerTitle}>Tap a card to flip it — see 3 real example sentences on the back!</div>
          <div className={sh.bannerText}>Press 🔊 to hear AI pronunciation. Hit "Got it!" when you know the word.</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrCyan}`}>
          <div className={sh.shLeft}>
            <span className={sh.shIcon}>🃏</span>
            <div>
              <div className={sh.shTitle}>Vocabulary Cards</div>
              <div className={sh.shSub}>Charlotte's Web · Session 1</div>
            </div>
          </div>
          <div className={sh.shBadge}>{idx+1} / {VOCAB_CARDS.length}</div>
        </div>

        <div className={s.body}>
          {/* Progress bar */}
          <div className={s.progRow}>
            <span className={s.progLbl}>Progress</span>
            <div className={s.progBar}><div className={s.progFill} style={{ width:`${prog}%` }} /></div>
            <span className={s.progNum}>{idx+1}/{VOCAB_CARDS.length}</span>
          </div>

          {/* Flip card */}
          <div className={`${s.scene} ${flipped ? s.flipped : ''}`} onClick={() => setFlipped(f => !f)}>
            <div className={s.cardInner}>
              {/* Front */}
              <div className={s.front}>
                <div className={s.frontTop}>
                  <button className={`${s.voiceBtn} ${speaking ? s.voicePulsing : ''}`} onClick={e => { e.stopPropagation(); speak() }}>🔊</button>
                  <div className={s.pos}>{card.pos}</div>
                </div>
                <div className={s.frontBody}>
                  <div className={s.word}>{card.word}</div>
                  <div className={s.def}>{card.definition}</div>
                  <div className={s.hint}><span style={{animation:'flipHint 1.5s ease-in-out infinite',display:'inline-block'}}>🔄</span> Tap to flip</div>
                </div>
              </div>
              {/* Back */}
              <div className={s.back}>
                <div className={s.backHdr}>
                  <span>Examples · {card.word}</span>
                  <button className={s.backBtn} onClick={e => { e.stopPropagation(); setFlipped(false) }}>← Front</button>
                </div>
                <div className={s.examples}>
                  {card.examples.map((ex,i) => (
                    <div key={i} className={s.example}>
                      <div className={s.exNum}>Example {i+1}</div>
                      <div className={s.exText} dangerouslySetInnerHTML={{ __html: ex }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className={s.nav}>
            <button className={s.navBtn} onClick={prev} disabled={idx===0}>←</button>
            <div className={s.dots}>
              {VOCAB_CARDS.map((_,i) => (
                <div key={i} className={`${s.dot} ${i===idx ? s.dotActive : ''} ${known.has(VOCAB_CARDS[i].id) ? s.dotKnown : ''}`} />
              ))}
            </div>
            <button className={s.navBtn} onClick={next} disabled={idx===VOCAB_CARDS.length-1}>→</button>
          </div>

          <div className={s.actions}>
            <button className={s.skipBtn} onClick={next}>Skip</button>
            <button className={s.gotBtn}  onClick={gotIt}>✓ Got it!</button>
          </div>
        </div>
      </div>
    </div>
  )
}
