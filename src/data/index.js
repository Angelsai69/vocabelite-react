// ── Vocab cards ──────────────────────────────────────────────
export const VOCAB_CARDS = [
  {
    id: 1, word: 'Tenacious', pos: 'adjective',
    definition: 'Holding firm to a purpose; not giving up easily.',
    examples: [
      'The <em>tenacious</em> spider rebuilt her web every morning after the rain.',
      'Charlotte was <em>tenacious</em> in her mission to save Wilbur.',
      'A <em>tenacious</em> student keeps practising even when the lesson is hard.',
    ],
  },
  {
    id: 2, word: 'Luminous', pos: 'adjective',
    definition: 'Emitting or reflecting bright light; glowing.',
    examples: [
      'The <em>luminous</em> moon lit the barnyard like a lantern.',
      'Her <em>luminous</em> eyes sparkled with curiosity.',
      'Fireflies left <em>luminous</em> trails across the meadow.',
    ],
  },
  {
    id: 3, word: 'Meticulous', pos: 'adjective',
    definition: 'Showing great attention to detail; very careful and precise.',
    examples: [
      'Charlotte was <em>meticulous</em> when she spun her web, each thread perfect.',
      'The baker was <em>meticulous</em> about measuring every ingredient.',
      'A <em>meticulous</em> scientist double-checks every result.',
    ],
  },
  {
    id: 4, word: 'Eloquent', pos: 'adjective',
    definition: 'Fluent and persuasive in speaking or writing.',
    examples: [
      'The <em>eloquent</em> spider wrote words in her web that amazed everyone.',
      'His <em>eloquent</em> speech moved the whole audience to tears.',
      'An <em>eloquent</em> letter can change a person\'s mind.',
    ],
  },
  {
    id: 5, word: 'Radiant', pos: 'adjective',
    definition: 'Sending out light; looking bright, happy, and healthy.',
    examples: [
      'The <em>radiant</em> sunrise painted the barn in shades of gold.',
      'Wilbur looked <em>radiant</em> after winning the ribbon at the fair.',
      'A <em>radiant</em> smile can brighten even the cloudiest day.',
    ],
  },
  {
    id: 6, word: 'Persevere', pos: 'verb',
    definition: 'To continue doing something despite difficulty or discouragement.',
    examples: [
      'Charlotte chose to <em>persevere</em>, writing one more word even when tired.',
      'Athletes <em>persevere</em> through pain to reach their goals.',
      'We must <em>persevere</em> when problems seem impossible to solve.',
    ],
  },
  {
    id: 7, word: 'Serene', pos: 'adjective',
    definition: 'Calm, peaceful, and untroubled.',
    examples: [
      'The <em>serene</em> pond reflected the clouds like a mirror.',
      'Wilbur felt <em>serene</em> napping in the warm afternoon hay.',
      'A <em>serene</em> mind thinks more clearly than a worried one.',
    ],
  },
  {
    id: 8, word: 'Gratitude', pos: 'noun',
    definition: 'The quality of being thankful; readiness to show appreciation.',
    examples: [
      'Wilbur felt deep <em>gratitude</em> for Charlotte\'s selfless friendship.',
      'Saying "thank you" is a simple act of <em>gratitude</em>.',
      'Expressing <em>gratitude</em> can strengthen any friendship.',
    ],
  },
]

// ── Quiz questions ───────────────────────────────────────────
export const QUIZ_QUESTIONS = [
  {
    id: 1,
    instruction: 'Choose the best meaning',
    question: 'What does "tenacious" mean?',
    options: ['Giving up quickly', 'Holding firm; not giving up', 'Moving very fast', 'Feeling confused'],
    correct: 1,
    xp: 20,
  },
  {
    id: 2,
    instruction: 'Pick the word that fits',
    question: 'Charlotte was ___ when spinning her perfect web.',
    options: ['careless', 'meticulous', 'luminous', 'serene'],
    correct: 1,
    xp: 25,
  },
  {
    id: 3,
    instruction: 'Choose the best meaning',
    question: 'A "luminous" object does what?',
    options: ['Makes loud sounds', 'Glows or shines brightly', 'Smells very sweet', 'Feels very heavy'],
    correct: 1,
    xp: 20,
  },
  {
    id: 4,
    instruction: 'Find the synonym',
    question: 'Which word means the same as "eloquent"?',
    options: ['Clumsy', 'Silent', 'Articulate', 'Confused'],
    correct: 2,
    xp: 30,
  },
  {
    id: 5,
    instruction: 'Pick the word that fits',
    question: 'Wilbur felt deep ___ for Charlotte\'s friendship.',
    options: ['anger', 'boredom', 'gratitude', 'confusion'],
    correct: 2,
    xp: 25,
  },
]

// ── Leaderboard ──────────────────────────────────────────────
export const LEADERBOARD = [
  { id: 1, rank: '🥇', name: 'SophiaReads',   avatar: '🦁', grade: 'Grade 5', words: 342, chapter: 18, xp: 8240, you: false },
  { id: 2, rank: '👑', name: 'You — Alex M.',  avatar: '🐯', grade: 'Grade 3', words: 180, chapter:  9, xp: 5120, you: true  },
  { id: 3, rank: '🥈', name: 'BookwormJake',   avatar: '🐻', grade: 'Grade 4', words: 215, chapter: 12, xp: 4880, you: false },
  { id: 4, rank: '🥉', name: 'MiaTheReader',   avatar: '🦊', grade: 'Grade 6', words: 198, chapter: 14, xp: 4310, you: false },
  { id: 5, rank: '4',  name: 'ReadingRocket99',avatar: '🐼', grade: 'Grade 3', words: 156, chapter:  7, xp: 3750, you: false },
]

// ── Buddy list ───────────────────────────────────────────────
export const BUDDIES = [
  { id: 1, emoji: '🦁', name: 'SophiaReads',    grade: 'Grade 5', streak: 18, xp: 8240, online: true,  pending: 'challenge' },
  { id: 2, emoji: '🐻', name: 'BookwormJake',   grade: 'Grade 4', streak:  7, xp: 4880, online: true,  pending: 'gift'      },
  { id: 3, emoji: '🦊', name: 'MiaTheReader',   grade: 'Grade 6', streak: 30, xp: 4310, online: false, pending: null        },
  { id: 4, emoji: '🐼', name: 'ReadingRocket99',grade: 'Grade 3', streak:  4, xp: 3750, online: false, pending: null        },
]

// ── Known / Weak words ───────────────────────────────────────
export const KNOWN_WORDS = [
  'tenacious','meticulous','serene','gratitude','hushed','luminous','eloquent','radiant',
  'persevere','diligent','benevolent','prudent','vivid','ominous','tranquil','resilient',
  'ardent','frugal','gallant','humble','intricate','jubilant','languid','melancholy',
  'nimble','opulent','peculiar','quaint','robust','stalwart','timid','unique',
  'valor','whimsical','zealous','adept','brisk','candid','daring','earnest',
  'fervent','gracious','honest','ideal','jovial','keen','loyal','mellow','noble','obedient',
]
export const WEAK_WORDS = [
  'ambiguous','brevity','cogent','daunting','enigmatic','fluctuate','garrulous',
  'harrowing','impetuous','jarring','kinetic','loquacious','myriad','nebulous',
  'ostensible','palpable','querulous','recalcitrant','somber','trepidation',
  'ubiquitous','vacuous','wary','xenial',
]

// ── Achievements ─────────────────────────────────────────────
export const ACHIEVEMENTS = [
  {icon:'🔥',name:'7 Day Streak',   earned:true },
  {icon:'📚',name:'50 Words',       earned:true },
  {icon:'⭐',name:'Perfect Quiz',   earned:true },
  {icon:'📖',name:'5 Chapters',     earned:true },
  {icon:'🏆',name:'Top 10',         earned:true },
  {icon:'🌟',name:'Word Wizard',    earned:true },
  {icon:'💎',name:'21 Day Streak',  earned:true },
  {icon:'🚀',name:'100 Words',      earned:true },
  {icon:'🦉',name:'Night Reader',   earned:false},
  {icon:'👑',name:'#1 Rank',        earned:false},
  {icon:'📝',name:'Story Author',   earned:false},
  {icon:'🎯',name:'All Missions',   earned:false},
]

// ── Chapters ─────────────────────────────────────────────────
export const CHAPTERS = [
  { id:1, icon:'📗', name:"Charlotte's Web",  meta:'9 chapters read · 5 words avg', status:'active'  },
  { id:2, icon:'📘', name:'Harry Potter',     meta:'0 chapters · Not started',       status:'locked'  },
  { id:3, icon:'📙', name:'Narnia',           meta:'0 chapters · Not started',       status:'locked'  },
]

// ── Feed items ───────────────────────────────────────────────
export const FEED_ITEMS = [
  { emoji:'🦁', text:'SophiaReads just completed Chapter 18 🎉',          time:'1h ago' },
  { emoji:'🐻', text:'BookwormJake earned the "Word Wizard" badge 🧙‍♂️',  time:'2h ago' },
  { emoji:'🦊', text:'MiaTheReader hit a 30-day streak 🔥',               time:'3h ago' },
  { emoji:'🐼', text:'ReadingRocket99 scored 100% on the quiz ⭐',        time:'5h ago' },
  { emoji:'🦁', text:'SophiaReads chose the plot twist: Dragon appears!', time:'6h ago' },
]
