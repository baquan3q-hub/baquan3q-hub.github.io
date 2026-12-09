// ✏️ Projects (from the Notion "Projects" database).
// cover: polaroid colours. image: optional screenshot in public/img/ (e.g. '/img/smartlife.png').

export type Project = {
  short: string // name on the polaroid
  title: string
  subtitle: string
  date: string
  role: string
  tags: string[]
  tools: string[]
  goal: string
  did: string[]
  outcome: string[]
  link: string
  linkLabel: string
  cover: { bg: string; ink: string }
  image?: string
}

export const projects: Project[] = [
  {
    short: 'A Day with Quan',
    title: 'Liberal Technology Display — Booth 3D "A Day with Quan"',
    subtitle: 'Interactive booth story for iSchoolBus + SchoolCare',
    date: 'Dec 2026',
    role: 'Product Owner + Scriptwriter',
    tags: ['Strategy', 'Problem Solving', 'Writing', 'Website Design', 'Video Editing'],
    tools: ['Claude Code', 'GitHub'],
    goal: 'Booth visitors only stay 1–3 minutes, often arrive mid-way, and the booth is noisy. They need to understand what the two products do, who they are for, and how they connect.',
    did: [
      'Storytelling instead of a feature list: 17 steps in 8 chapters following "one school day". Each step has one frame: what happens · who gets notified · who acts next.',
      'Systems thinking: one data file is the source of truth → it drives both the interactive web (TV + control panel) and a looping MP4 film.',
      'Designed for the real users: the control panel gives booth staff talking points; after 60 s with no clicks the TV plays by itself.',
      'No over-claiming: every figure was claim-checked, with ⚑ flags where the product team still had to confirm.',
    ],
    outcome: [
      'From script to a Vercel deploy; every feedback round had a working build to review.',
      'Draw calls 2,919 → 638, fps 52 → 60.',
      '40+ automated checks click the control panel and compare against the TV screen.',
    ],
    link: 'https://liberal-a-day-with-quan.vercel.app',
    linkLabel: 'Open the booth demo',
    cover: { bg: '#e31b23', ink: '#ffffff' },
  },
  {
    short: 'SmartLife',
    title: 'SmartLife — All-in-one Life & Study Super App for Students',
    subtitle: 'A personal "control center" for university students',
    date: 'May 2026',
    role: 'Solo Product Owner + Business Analyst + Developer',
    tags: ['Strategy', 'Project Management', 'Problem Solving', 'Research', 'Website Design', 'Writing'],
    tools: ['Antigravity IDE', 'Claude Code', 'Google Workspace', 'Draw.io', 'Figma', 'GitHub'],
    goal: "Students' data is fragmented: grades in one app, spending in another, to-dos and habits everywhere, so they can't see the full picture or make good decisions. Goal: one hub that connects study, finance, habits and career data, with AI advice based on the user's own data.",
    did: [
      'Analysed student pain points and defined 10+ modules (GPA, AI Career Coach, CV Builder, Finance, Kanban, Habit, Journal, Pomodoro…) over 6 months.',
      'Wrote product docs: Business Context, Feature Specs, System Architecture, Pricing Strategy, TAM/SAM/SOM.',
      'Designed a Freemium model with 5 Pro plans and Free/Pro feature gating.',
      'Designed the database (30+ SQL schemas, Row Level Security) and built the app with React + TypeScript + Supabase.',
      'Integrated Gemini AI and Google Tasks / Calendar / Drive (two-way sync).',
      'Opened SmartLife to external AI: scoped personal API keys, REST API /api/v1, an MCP server (13 tools) for Claude & Gemini, and a personal Telegram bot.',
    ],
    outcome: [
      'Live Web/PWA at smartlife.courses with 10+ connected modules.',
      'An open AI platform: my data works with Claude, Gemini and a Telegram bot through secure, scoped API keys.',
      'Stronger product thinking, requirement analysis, prioritisation (MVP → iterations), pricing and non-functional requirements.',
    ],
    link: 'https://smartlife.courses',
    linkLabel: 'Visit smartlife.courses',
    cover: { bg: '#111111', ink: '#f2f2ef' },
  },
  {
    short: 'CogniLearn',
    title: 'CogniLearn — AI Adaptive Learning Platform',
    subtitle: 'K-12 platform that diagnoses knowledge gaps',
    date: 'Jan – Jun 2026',
    role: 'Product & research team member',
    tags: ['Research', 'Strategy', 'Communication', 'Problem Solving', 'Writing', 'Data Analytics', 'Reporting'],
    tools: ['Antigravity IDE', 'Google Workspace', 'GitHub'],
    goal: "Teachers lack time to find each student's knowledge gaps. CogniLearn diagnoses weaknesses, personalises practice and gives in-exam hints without revealing answers — for students, teachers and parents.",
    did: [
      'Challenged and co-shaped product ideas; gave user-centred feedback to refine features.',
      "Analysed and visualised pilot data (submissions, attempts, knowledge profiles) to evaluate the system's impact.",
      'Presented the project at competitions; built proposals, docs and slides to onboard teachers.',
    ],
    outcome: [
      '1st Prize, Student Research — Faculty & VNU University of Education (2026).',
      'Aspiring Youth Award — ActTNE: Green Intelligence Challenge, British Council (2026).',
      'Pilot: 83 submissions, 1,335 attempts, 225 learner knowledge profiles.',
    ],
    link: 'https://github.com/ducduong12123/cogni_learn',
    linkLabel: 'View on GitHub',
    cover: { bg: '#f2c94c', ink: '#111111' },
  },
  {
    short: 'LMS EdTech',
    title: 'LMS EdTech Platform — Personalised LMS with Early Intervention',
    subtitle: 'One platform for Admin, Teacher, Student and Parent',
    date: 'Mar – Jun 2026',
    role: 'Product Owner, Solution Architect & Developer',
    tags: ['Research', 'Strategy', 'Problem Solving', 'Project Management', 'Website Design', 'Writing', 'Data Analytics'],
    tools: ['Antigravity IDE', 'Draw.io', 'Google Workspace'],
    goal: 'English centres run on scattered tools, nobody sees learning-behaviour data, and struggling students are noticed too late. Goal: research how an LMS should work, then build one platform that turns learning data into early-intervention signals.',
    did: [
      'Researched LMS concepts and 5 learning theories (Constructivism, SRL, Formative Assessment, Learning Analytics, Parental Involvement).',
      'Defined target users and scope, then mapped every feature in an FDD (Functional Decomposition Diagram).',
      'Challenged ideas with an AI IDE, then drew flowcharts and user flows.',
      'Built the full-stack app with Next.js + Supabase + Gemini AI using Design Science Research.',
      'Wrote the final report, slides and demo videos.',
    ],
    outcome: [
      'Working MVP with 4 role portals, ~90k lines of TypeScript, 19 migrations with Row Level Security.',
      'AI knowledge-gap analysis, real-time parent dashboard, online payments, PWA install.',
      'Grew systems thinking (theory → design principles → features) and end-to-end ownership.',
    ],
    link: 'https://github.com/baquan3q-hub/lms-edtech-platform',
    linkLabel: 'View on GitHub',
    cover: { bg: '#2f5bea', ink: '#ffffff' },
  },
  {
    short: 'SSCS',
    title: 'SSCS — Smart Student Classifier & Early Warning System',
    subtitle: 'Machine Learning + Circular 22/2021 rules',
    date: 'May – Jun 2026',
    role: 'Solo builder, from idea to deployment',
    tags: ['Research', 'Problem Solving', 'Data Analytics', 'Strategy', 'Reporting', 'Writing'],
    tools: ['Antigravity IDE', 'GitHub'],
    goal: 'Teachers classify students by hand under Circular 22/2021/TT-BGDĐT — slow, error-prone, and only at term end. Goal: classify exactly as the regulation says, predict results mid-term with ML, and warn teachers early.',
    did: [
      'Turned every rule of Circular 22 (score thresholds, comment subjects, 45-absence limit, Art. 9 adjustment) into a Rule Engine.',
      'Generated a synthetic dataset of 1,000 students with deliberate edge cases.',
      'Engineered 16 features and trained Decision Tree and Random Forest models.',
      'Hybrid architecture: legal rules override ML, plus consensus confidence and borderline alerts.',
      'Early Warning score (0–100) with Vietnamese explanations (XAI) and "level-up" tips.',
      'Built the 8-tab Streamlit app with AI pair-programming and deployed it.',
    ],
    outcome: [
      'Live app with 8 modules; ~4,900 lines of Python in 14 modules, plus report and manual.',
      'Learned to turn regulations into business rules and design explainable tools for teachers.',
    ],
    link: 'https://github.com/baquan3q-hub/smart-student-classifier',
    linkLabel: 'View on GitHub',
    cover: { bg: '#1f8a5b', ink: '#f2f2ef' },
  },
  {
    short: 'WorkFlowEnglish',
    title: 'WorkFlowEnglish — AI-powered English & IELTS Self-Study',
    subtitle: 'One daily study path across 5 IELTS areas',
    date: 'Feb 2026',
    role: 'Learner + Product Owner, built solo',
    tags: ['Problem Solving', 'Research', 'Strategy', 'Website Design', 'Communication'],
    tools: ['Claude Code', 'Antigravity IDE', 'Google Workspace'],
    goal: 'My IELTS study was scattered: words in a notebook, flashcards in one app, tests on random sites, and no view of my weak question types. Goal: one tool that turns my own vocabulary and mistakes into a daily study path.',
    did: [
      'Interviewed classmates about how they study and where they get stuck.',
      'Asked my English teacher for feedback on the learning flow and turned it into improvements.',
      'Designed connected modules: vocabulary → spaced-repetition flashcards → skill practice → error log → progress dashboard.',
      'Wrote the roadmap and shipped 50+ phased releases with React + TypeScript + Supabase + Gemini AI.',
    ],
    outcome: [
      '~66k lines of TypeScript; all 12 Reading question types, Listening with dictation, AI feedback for Writing and Speaking.',
      'Stronger systems thinking, creative problem solving and iteration from real feedback.',
    ],
    link: '',
    linkLabel: '',
    cover: { bg: '#f2f2ef', ink: '#111111' },
  },
  {
    short: 'Truyện mở ra',
    title: 'Truyện mở ra – Điều hay nở hoa',
    subtitle: 'Zero-cost digital learning repository for primary teachers',
    date: 'Jun – Aug 2026',
    role: 'BA + builder',
    tags: ['Research', 'Problem Solving', 'Strategy', 'Website Design', 'Project Management', 'Communication'],
    tools: ['Antigravity IDE', 'GitHub'],
    goal: 'Primary Education students wanted to share ~86 grade-4 reading materials (videos, podcasts, worksheets, scripts) — too heavy for free storage, with a budget of 0 VND.',
    did: [
      'Gathered needs and measured the size of each material type.',
      'Proposed hosting video & audio on YouTube and embedding them, so the free database only stores metadata.',
      'Scoped it as a resource library, not an LMS.',
      'Prototyped fast with AI, then built the real site; added admin roles and a moderated Community.',
    ],
    outcome: [
      'Free-to-run website (React + Supabase free tier + Vercel + YouTube) — 0 VND hosting.',
      '~86 materials organised by lesson and purpose; the team manages content themselves.',
    ],
    link: 'https://github.com/baquan3q-hub/Khohoclieusotieuhoc',
    linkLabel: 'View on GitHub',
    cover: { bg: '#f08bb0', ink: '#111111' },
  },
  {
    short: 'EnglishGo',
    title: 'EnglishGo — English Learning Web App (UI/UX)',
    subtitle: 'Self-study site for grades 6–9',
    date: 'Jun 2026',
    role: 'UI/UX designer',
    tags: ['Website Design', 'Graphic Design', 'Research', 'Problem Solving'],
    tools: ['Figma'],
    goal: 'Design a friendly English learning website for lower-secondary students: 5–10 minute lessons, videos, notes and quick tests, clear enough to self-study.',
    did: [
      'Designed the full UI in Figma: Home, Lessons, Unit detail, Tests and a 15-minute test flow.',
      'Built the design system: Inter type scale, colour tokens and ~60 custom icons.',
      'Handed the design off to a teammate who built it in HTML/CSS/JS.',
    ],
    outcome: ['6 responsive pages built closely from the Figma design system.'],
    link: 'https://www.figma.com/design/qVED8pcvQ4GAdAWFZHw0xJ/Final-Exam-Ptr-Web-APp?node-id=3-29',
    linkLabel: 'Open in Figma',
    cover: { bg: '#8fd3ff', ink: '#111111' },
  },
]
