import StaticLayout from './StaticLayout'
import s from './StaticPage.module.css'

const SECTIONS = [
  ['👧 Children\'s Privacy (COPPA)','We take children\'s privacy seriously. VocabElite is designed for users ages 6–18. We do not collect personal information from children under 13 without verifiable parental consent. Parents can review, delete, or restrict their child\'s data at any time by contacting privacy@vocabelite.com.'],
  ['📦 Data We Collect','We collect: (1) account information (name, email, grade level), (2) learning progress data (words learned, quiz scores, streaks), (3) device/browser data for app performance, and (4) optional profile information. We never collect sensitive personal data like location, government IDs, or financial information.'],
  ['🚫 Data We Never Sell','We will never sell, rent, or trade your personal data to third parties for advertising purposes. Your data is used solely to improve your learning experience on VocabElite.'],
  ['🛡️ How We Protect Your Data','All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We use SOC 2 Type II certified infrastructure. Access to student data is strictly limited to authorised personnel.'],
  ['⚙️ Your Rights','You have the right to access, correct, export, or delete your data at any time. Email privacy@vocabelite.com with your request. We respond within 30 days.'],
]

export default function Privacy() {
  return (
    <StaticLayout emoji="🔒" title="Privacy Policy" navColor="var(--blue)">
      <div className={s.heroEmoji}>🔒</div>
      <h1 className={s.heroTitle}>Privacy Policy</h1>
      <p className={s.heroSub}>Last updated: January 1, 2025 · COPPA Compliant</p>
      {SECTIONS.map(([title,text]) => (
        <div key={title} className={s.card}><h2 className={s.cardTitle}>{title}</h2><p className={s.cardText}>{text}</p></div>
      ))}
    </StaticLayout>
  )
}
