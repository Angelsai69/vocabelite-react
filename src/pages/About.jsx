import StaticLayout from './StaticLayout'
import s from './StaticPage.module.css'

export default function About() {
  return (
    <StaticLayout emoji="📖" title="About Us" navColor="var(--o100)">
      <div className={s.heroEmoji}>📖</div>
      <h1 className={s.heroTitle}>About VocabElite</h1>
      <p className={s.heroSub}>We believe every child deserves to fall in love with words — and stories are the best way to make that happen.</p>
      <div className={s.card}><div className={s.cardIcon}>🌱</div><h2 className={s.cardTitle}>Our Mission</h2><p className={s.cardText}>VocabElite was founded in 2023 by a team of educators and engineers who noticed a gap: kids were bored by vocabulary drills but captivated by stories. We combined both — using AI to generate personalised stories that embed new words naturally, just like real reading does.</p></div>
      <div className={s.card}><div className={s.cardIcon}>🏫</div><h2 className={s.cardTitle}>Trusted by Schools</h2><p className={s.cardText}>Over 500 classrooms across the US and Canada use VocabElite. Our content is Common Core aligned, COPPA compliant, and reviewed by reading specialists. Students using VocabElite show an average 34% improvement in standardised vocabulary tests within 8 weeks.</p></div>
      <div className={s.card}><div className={s.cardIcon}>🤝</div><h2 className={s.cardTitle}>Our Team</h2><p className={s.cardText}>We're a diverse team of 24 people — teachers, NLP researchers, game designers, and parents — united by one goal: making kids love reading. We're headquartered in Austin, TX, with remote team members across 8 countries.</p></div>
    </StaticLayout>
  )
}
