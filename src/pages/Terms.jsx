import StaticLayout from './StaticLayout'
import s from './StaticPage.module.css'

const SECTIONS = [
  ['✅ Acceptance','By using VocabElite, you agree to these Terms. If you are under 18, your parent or guardian must review and accept these Terms on your behalf.'],
  ['📚 Permitted Use','VocabElite is licensed for personal, non-commercial educational use. You may not copy, distribute, or create derivative works from our content, AI-generated stories, or software without express written permission.'],
  ['🤖 AI-Generated Content','Stories and vocabulary content are AI-generated and reviewed by educators. While we strive for accuracy, VocabElite is not liable for errors in AI-generated content. We update our content systems regularly to improve quality.'],
  ['🚫 Prohibited Conduct','You may not: (1) share login credentials, (2) use the platform to harass other users, (3) attempt to reverse-engineer our AI models, or (4) upload harmful, offensive, or copyright-infringing content.'],
  ['💳 Subscriptions & Refunds','Free tier accounts are available to all students. Premium subscriptions are billed monthly or annually. Refunds are available within 14 days of purchase. Cancel anytime from your account settings.'],
  ['⚖️ Limitation of Liability','VocabElite is provided "as is." We are not liable for indirect or consequential damages arising from use of the platform. Our total liability shall not exceed the amount paid in the 12 months preceding a claim.'],
]

export default function Terms() {
  return (
    <StaticLayout emoji="📋" title="Terms of Service" navColor="var(--purple)">
      <div className={s.heroEmoji}>📋</div>
      <h1 className={s.heroTitle}>Terms of Service</h1>
      <p className={s.heroSub}>Effective: January 1, 2025 · Version 2.1</p>
      {SECTIONS.map(([title,text]) => (
        <div key={title} className={s.card}><h2 className={s.cardTitle}>{title}</h2><p className={s.cardText}>{text}</p></div>
      ))}
    </StaticLayout>
  )
}
