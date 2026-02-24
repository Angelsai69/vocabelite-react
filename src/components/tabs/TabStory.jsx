import { useState } from 'react'
import s  from './TabStory.module.css'
import sh from './shared.module.css'

const STORY_TEXT = `
<p>The morning dew glistened on each strand of Charlotte's <span class="hl">meticulous</span> web as Wilbur trotted out of the barn. The spider had been awake since moonrise, her eight legs working with <span class="hl">tenacious</span> purpose to craft the most <span class="hl">luminous</span> design the farm had ever seen.</p>
<p>"Charlotte," Wilbur called, his voice <span class="hl">radiant</span> with <span class="hl">gratitude</span>, "it's the most beautiful thing I've ever seen." He gazed up at the shimmering threads, each one catching the sunrise like a fragment of glass.</p>
<p>Charlotte descended slowly from the corner of her web. "Words have power, dear Wilbur," she said in her <span class="hl">eloquent</span> way. "We must choose them wisely." She had written <em>HUMBLE</em> in silver thread — and the whole barn had fallen <span class="hl">serene</span> with wonder.</p>
`

const CHOICES = [
  { icon:'🐷', text:"Wilbur wins the ribbon — the farmers celebrate with a feast" },
  { icon:'🕷️', text:"Charlotte weaves a secret word that saves Wilbur forever" },
  { icon:'🌧️', text:"A storm tests the farm — Charlotte and Wilbur must work together" },
]

const CHAPTERS = [
  { num:'1', name:'The Web Is Spun',       status:'done',    votes:[62,22,16] },
  { num:'2', name:'Words in the Rafters',  status:'done',    votes:[44,38,18] },
  { num:'3', name:'The State Fair',        status:'current', votes:null       },
  { num:'4', name:'Chapter 4',             status:'future',  votes:null       },
  { num:'5', name:'Chapter 5',             status:'future',  votes:null       },
]

export default function TabStory() {
  const [miniTab,   setMiniTab]   = useState('read')
  const [selected,  setSelected]  = useState(null)
  const [voted,     setVoted]     = useState(false)

  function vote(i) {
    if (voted) return
    setSelected(i)
    setVoted(true)
  }

  return (
    <div>
      <div className={`${sh.banner} ${sh.bannerPurple}`}>
        <span className={sh.bannerIcon}>📖</span>
        <div>
          <div className={sh.bannerTitle}>Read your personalised AI story chapter</div>
          <div className={sh.bannerText}>Tap highlighted words to see definitions. Then vote on what happens next!</div>
        </div>
      </div>
      <div className={sh.card}>
        <div className={`${sh.secHdr} ${sh.hdrPurple}`}>
          <div className={sh.shLeft}><span className={sh.shIcon}>📖</span><div><div className={sh.shTitle}>Story Chapter</div><div className={sh.shSub}>Charlotte's Web · Chapter 3 · E.B. White style</div></div></div>
          <div className={sh.shBadge}>850 words</div>
        </div>

        <div className={s.miniTabs}>
          {['read','map'].map(t => (
            <button key={t} className={`${s.mTab} ${miniTab===t ? s.mTabActive : ''}`} onClick={() => setMiniTab(t)}>
              {t === 'read' ? '📖 Read' : '🗺️ Story Map'}
            </button>
          ))}
        </div>

        {miniTab === 'read' && (
          <>
            <div className={s.body}>
              <div className={s.styleTag}><span>✍️</span> E.B. White style · AI-generated</div>
              <div className={s.storyText} dangerouslySetInnerHTML={{ __html: STORY_TEXT.replaceAll('<span class="hl">', '<span class="vocab-hl">') }} />
            </div>
            <div className={s.choices}>
              <div className={s.choicesLabel}>🗳️ What happens next? Vote to shape the story!</div>
              {CHOICES.map((c,i) => (
                <button key={i}
                  className={`${s.choiceBtn} ${selected===i ? s.choiceSelected : ''} ${voted && selected!==i ? s.choiceFaded : ''}`}
                  onClick={() => vote(i)}
                >
                  <div className={s.choiceIcon}>{c.icon}</div>
                  {c.text}
                  {voted && selected===i && <span className={s.votedBadge}>✓ Your vote</span>}
                </button>
              ))}
            </div>
          </>
        )}

        {miniTab === 'map' && (
          <div className={s.mapBody}>
            <div className={s.mapTitle}>📚 Story Map — Charlotte's Web</div>
            <div className={s.mapSub}>Follow along as the AI story unfolds chapter by chapter</div>
            {CHAPTERS.map((ch,i) => (
              <div key={i} className={s.chRow}>
                <div className={`${s.chNode} ${ch.status==='done' ? s.chDone : ch.status==='current' ? s.chCurrent : s.chFuture}`}>
                  {ch.status==='done' ? '✓' : ch.status==='current' ? '▶' : ch.num}
                </div>
                <div className={s.chContent}>
                  <div className={s.chName}>{ch.name}</div>
                  {ch.votes && (
                    <>
                      <div className={s.chResult}>Community voted · {ch.votes[0]}% won</div>
                      <div className={s.voteBar}><div className={s.vbFill} style={{ width:`${ch.votes[0]}%`, background:'var(--o100)' }} /></div>
                    </>
                  )}
                  {ch.status === 'current' && <div className={s.chChips}><span className={s.chip}>✍️ Writing now</span><span className={s.chipWin}>🗳️ Vote open</span></div>}
                  {ch.status === 'future'  && <div className={s.chChips}><span className={s.chip}>🔒 Locked</span></div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
