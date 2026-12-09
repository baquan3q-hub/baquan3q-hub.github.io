// ✏️ Photos. Each image lives in public/img/<folder>/ as two WebP files:
//   <name>.webp (long edge 1600px, shown in the lightbox) and <name>-t.webp (560px thumbnail).
// To add one: drop both files in, then add ph('<folder>/<name>', width, height, 'caption').

export type Photo = { src: string; thumb: string; w: number; h: number; caption?: string }

export const ph = (path: string, w: number, h: number, caption?: string): Photo => ({
  src: `/img/${path}.webp`,
  thumb: `/img/${path}-t.webp`,
  w,
  h,
  caption,
})

// Keyed by Project.short. The first photo is the polaroid cover.
export const projectPhotos: Record<string, Photo[]> = {
  'A Day with Quan': [
    ph('projects/aday-01_intro', 1600, 900, 'Intro screen'),
    ph('projects/aday-02_card_tap', 1600, 900, 'Card tap'),
    ph('projects/aday-09_control_panel', 1600, 1000, 'Control panel for booth staff'),
  ],
  SmartLife: [ph('projects/smartlife-1', 738, 1600), ph('projects/smartlife-2', 1600, 917)],
  CogniLearn: [
    ph('projects/cognilearn-1', 1600, 1263),
    ph('projects/cognilearn-2', 1600, 941),
    ph('projects/cognilearn-3', 1417, 714),
    ph('projects/cognilearn-4', 1375, 698),
  ],
  'LMS EdTech': [ph('projects/lms-1', 1339, 1432, 'FDD — E-Learning')],
  SSCS: [
    ph('projects/sscs-1', 1600, 914),
    ph('projects/sscs-2', 1600, 1054),
    ph('projects/sscs-3', 1600, 1069),
    ph('projects/sscs-4', 1600, 989),
  ],
  WorkFlowEnglish: [ph('projects/workflowenglish-1', 1600, 951), ph('projects/workflowenglish-2', 1600, 950)],
  'Truyện mở ra': [
    ph('projects/truyen-1', 1330, 850, 'Kho học liệu số'),
    ph('projects/truyen-2', 1020, 1020, 'Kho học liệu số'),
  ],
  EnglishGo: [
    ph('projects/englishgo-1', 1600, 904),
    ph('projects/englishgo-2', 1600, 1298),
    ph('projects/englishgo-3', 1600, 1177),
  ],
}

const top10 = 'Top 10 Tuổi Trẻ Startup Award 2026'
const top5 = 'Top 5 Science Initiative 2026 · VnExpress'

export const awardPhotos = {
  top10: [ph('awards/top10-a', 1600, 1200, top10), ph('awards/top10-b', 1200, 1600, top10)],
  top5: [ph('awards/top5-a', 1600, 1200, top5), ph('awards/top5-b', 1200, 1600, top5)],
  aspiring: [ph('awards/aspiring', 1600, 1132, 'Aspiring Youth Award')],
  aiRiser: [ph('awards/ai-riser', 1600, 1132, 'AI Riser Vietnam 2026')],
  firstPrize: [
    ph('awards/nckh1-khoa', 1200, 1600, 'First prize — faculty level'),
    ph('awards/nckh1-truong', 1600, 1066, 'First prize — university level, final round'),
  ],
  secondPrize: [
    ph('awards/vnu2-a', 1200, 1600, 'Second prize — VNU level'),
    ph('awards/vnu2-b', 1600, 1200, 'Second prize — VNU level'),
  ],
  googleAi: [ph('awards/google-ai', 1600, 1236, 'Google AI Professional Certificate')],
  gemini: [ph('awards/gemini', 1600, 1236, 'Gemini Certified Student')],
  ba: [ph('awards/ba', 1600, 1236, 'Business Analysis Foundations')],
  photoshop: [ph('awards/photoshop', 1126, 796, 'Photoshop Mastery Course')],
}

// Liberal Technology, grouped. The first photo of each group goes on the card's photo pile.
export const experienceGroups: { group: string; photos: Photo[] }[] = [
  {
    group: 'Team',
    photos: [
      ph('experience/team-1', 1447, 817, 'Team iSchoolBus'),
      ph('experience/team-2', 1445, 1512, 'Team iSchoolBus'),
      ph('experience/team-3', 1457, 1522, 'Team iSchoolBus'),
    ],
  },
  { group: 'Rewards', photos: [...awardPhotos.top10, ...awardPhotos.top5] },
  {
    group: 'Work',
    photos: [
      ph('experience/features', 1600, 908, '11 features in 2 weeks'),
      ph('experience/agent-1', 1230, 1030, 'AI-agent automation'),
      ph('experience/agent-2', 1235, 920, 'AI-agent automation'),
      ph('experience/agent-3', 1513, 637, 'AI-agent automation'),
      ph('experience/hubdocs', 1600, 907, 'Docs Hub'),
    ],
  },
  {
    group: 'Training',
    photos: [
      ph('experience/training-1', 900, 1600, 'Training iSchoolBus — demo SchoolCare'),
      ph('experience/training-2', 1600, 1220, 'Training iSchoolBus — demo SchoolCare'),
    ],
  },
  {
    group: 'Moments',
    photos: [
      ph('experience/moment-1', 1600, 1200, 'Meeting weekend + investor · party + cafe'),
      ph('experience/moment-2', 1600, 738, 'Meeting weekend + investor · party + cafe'),
      ph('experience/moment-3', 1600, 1200, 'Meeting weekend + investor · party + cafe'),
      ph('experience/moment-4', 1600, 1200, 'Meeting weekend + investor · party + cafe'),
    ],
  },
]
