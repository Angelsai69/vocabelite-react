# 📖 VocabElite — Vite + React

AI-powered vocabulary learning app for kids. Converted from a single HTML prototype to a fully scaffolded Vite + React project, deployable to Vercel or Netlify in minutes.

---

## 🚀 Quick Start

```bash
# 1 — Install dependencies
npm install

# 2 — Run dev server
npm run dev

# 3 — Open http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build locally
```

---

## ☁️ Deploy

### Vercel (recommended)
```bash
npm install -g vercel
vercel          # follow prompts, done!
```
Or connect your GitHub repo at **vercel.com** → "Import Project".

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --build --prod
```
Or drag-and-drop the `/dist` folder at **app.netlify.com**.

Both platforms auto-detect Vite and set:
- Build command: `npm run build`
- Output directory: `dist`

> SPA routing is handled by `vercel.json` and `netlify.toml` already included.

---

## 🗂️ Project Structure

```
vocabelite/
├── public/
│   └── owl.svg                  # favicon
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx        ✅ Fully interactive sign-up/sign-in
│   │   ├── AuthModal.module.css
│   │   ├── AppNav.jsx           ✅ Streak, coins, missions dropdown
│   │   ├── AppNav.module.css
│   │   ├── BottomNav.jsx        ✅ 6-tab bottom navigation
│   │   ├── BottomNav.module.css
│   │   ├── HomeNav.jsx          ✅ Marketing nav with auth buttons
│   │   ├── HomeNav.module.css
│   │   ├── StarCanvas.jsx       ✅ Confetti star burst animation
│   │   └── tabs/
│   │       ├── shared.module.css
│   │       ├── TabOnboard.jsx   ✅ Grade + book selection
│   │       ├── TabVocab.jsx     ✅ 3D flip cards + TTS pronunciation
│   │       ├── TabStory.jsx     ✅ Story reader + plot voting
│   │       ├── TabQuiz.jsx      ✅ Full quiz with scoring + XP
│   │       ├── TabHof.jsx       ✅ Leaderboard with filters
│   │       ├── TabProgress.jsx  ✅ Streak cal, word lists, achievements
│   │       ├── TabBuddies.jsx   ✅ Gift, challenge, team up, share
│   │       ├── TabFeeds.jsx     ✅ Community activity feed
│   │       └── TabProfile.jsx   ✅ Settings (toggleable)
│   ├── data/
│   │   └── index.js             📊 All mock data (vocab, quiz, leaderboard…)
│   ├── pages/
│   │   ├── Home.jsx             🏠 Landing page with mascot owl
│   │   ├── Home.module.css
│   │   ├── Demo.jsx             🎮 Main app shell + tab routing
│   │   ├── Demo.module.css
│   │   ├── About.jsx            📖 About Us page
│   │   ├── Privacy.jsx          🔒 Privacy Policy page
│   │   ├── Terms.jsx            📋 Terms of Service page
│   │   ├── Contact.jsx          ✉️  Contact form page
│   │   ├── StaticLayout.jsx     🔧 Shared layout for static pages
│   │   └── StaticPage.module.css
│   ├── styles/
│   │   └── globals.css          🎨 Design tokens, animations, resets
│   ├── App.jsx                  🔀 Router + global useState
│   └── main.jsx                 ⚡ Entry point
├── index.html
├── vite.config.js
├── vercel.json                  ☁️ SPA redirect config
├── netlify.toml                 ☁️ SPA redirect config
└── package.json
```

---

## 🔌 Next Steps: Hook Up a Real Backend

State is managed with `useState` throughout. When you're ready to scale:

| Feature      | Recommended service              |
|---|---|
| Auth         | **Supabase Auth** or Firebase Auth |
| Database     | **Supabase** (Postgres) or Firestore |
| AI stories   | **Anthropic Claude API** (`/api/story`) |
| AI vocab     | Claude API with grade-level prompts |
| State mgmt   | Upgrade to **Zustand** (drop-in, minimal refactor) |

### Adding Supabase (auth example)
```bash
npm install @supabase/supabase-js
```
Then swap `handleAuthSuccess()` in `App.jsx` for a real `supabase.auth.signInWithPassword()` call.

---

## 🎨 Design System

All tokens live in `src/styles/globals.css` as CSS custom properties:

```css
--o100: #FF7336;  /* Primary orange */
--cyan: #35C3C3;  /* Vocab cards */
--purple: #8850F0; /* Story */
--green: #35D234; /* Quiz / correct */
--maize: #F4D06A; /* XP / gold */
```

Fonts: **Short Stack** (UI) + **Dekko** (hero catchphrase) via Google Fonts.

---

## 📝 License

MIT — use freely for educational projects.
