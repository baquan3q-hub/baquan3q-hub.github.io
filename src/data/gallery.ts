// ✏️ Photos. Each image lives in public/img/<folder>/ as two WebP files:
//   <name>.webp (long edge 1600px, shown in the lightbox) and <name>-t.webp (560px thumbnail).
// To add one: drop both files in, then add ph('<folder>/<name>', width, height, 'caption').

import type { Text } from '../lib/i18n'

export type Photo = { src: string; thumb: string; w: number; h: number; caption?: Text }

/** caption: plain text, or { en: '...', vi: '...' } when it should be translated. */
export const ph = (path: string, w: number, h: number, caption?: Text): Photo => ({
  src: `/img/${path}.webp`,
  thumb: `/img/${path}-t.webp`,
  w,
  h,
  caption,
})

// Keyed by Project.short. The first photo is the polaroid cover.
export const projectPhotos: Record<string, Photo[]> = {
  // Card 08: cover + shared strip, then one entry per sub-project (Project.parts[].photos)
  '3D Product Story - Web & Video': [
    ph('projects/citybus-01_intro', 1600, 900, { en: 'City SchoolBus — opening flyover', vi: 'City SchoolBus — cảnh mở đầu' }),
    ph('projects/aday-01_intro', 1600, 900, { en: 'A Day with Quan — intro screen', vi: 'A Day with Quan — màn hình mở đầu' }),
  ],
  'City SchoolBus': [
    ph('projects/citybus-01_intro', 1600, 900, { en: 'Opening flyover', vi: 'Cảnh mở đầu' }),
    ph('projects/citybus-02_pickup', 1600, 900, { en: 'Boarding at a shared stop', vi: 'Lên xe tại điểm đón chung' }),
    ph('projects/citybus-08_street_before_after', 1600, 1482, {
      en: 'Street before / after the Blender kit',
      vi: 'Cảnh phố trước / sau bộ chi tiết Blender',
    }),
    ph('projects/citybus-09_control_panel', 1440, 900, { en: 'Presenter control panel', vi: 'Bảng điều khiển cho người thuyết minh' }),
  ],
  'A Day with Quan': [
    ph('projects/aday-01_intro', 1600, 900, { en: 'Intro screen', vi: 'Màn hình mở đầu' }),
    ph('projects/aday-02_card_tap', 1600, 900, { en: 'Card tap', vi: 'Quẹt thẻ' }),
    ph('projects/aday-09_control_panel', 1600, 1000, { en: 'Control panel for booth staff', vi: 'Bảng điều khiển cho nhân viên gian hàng' }),
  ],
  SmartLife: [
    ph('projects/smartlife-1', 738, 1600, {
      en: 'Mobile: personal hub & extensions',
      vi: 'Mobile: trung tâm cá nhân & tiện ích mở rộng',
    }),
    ph('projects/smartlife-2', 1600, 917, {
      en: 'Web: to-do board, Pomodoro, habits',
      vi: 'Web: bảng việc cần làm, Pomodoro, thói quen',
    }),
  ],
  CogniLearn: [
    ph('projects/cognilearn-1', 1600, 1263),
    ph('projects/cognilearn-2', 1600, 941),
    ph('projects/cognilearn-3', 1417, 714),
    ph('projects/cognilearn-4', 1375, 698),
  ],
  'LMS EdTech': [ph('projects/lms-1', 1339, 1432, { en: 'Feature map (FDD) — E-Learning', vi: 'Sơ đồ chức năng (FDD) — E-Learning' })],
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
    ph('projects/truyen-bao', 1286, 878, {
      en: 'Article in the Psychology – Education e-Journal, 22 Dec 2026',
      vi: 'Bài trên Tạp chí điện tử Tâm lý – Giáo dục, 22/12/2026',
    }),
  ],
  EnglishGo: [
    ph('projects/englishgo-1', 1600, 904),
    ph('projects/englishgo-2', 1600, 1298),
    ph('projects/englishgo-3', 1600, 1177),
  ],

  // Learning Design tab
  'Interactive E-Books': [
    ph('projects/ebook-4', 1600, 909, 'Ba người bạn trên bầu trời'),
    ph('projects/ebook-3', 1600, 923, 'Ba người bạn trên bầu trời'),
    ph('projects/ebook-2', 1600, 915, { en: 'Lesson video inside the e-book', vi: 'Video bài học trong ebook' }),
    ph('projects/ebook-1', 1600, 915, { en: 'Display & sound settings', vi: 'Cài đặt giao diện & âm thanh' }),
    ph('projects/ebook-7', 1600, 925, 'Hành trình của Hạt Cơm Dẻo'),
    ph('projects/ebook-6', 1600, 921, { en: '3D room: the digestive system', vi: 'Phòng 3D: ngôi nhà tiêu hoá' }),
    ph('projects/ebook-8', 1600, 925, { en: 'Guide for pupils and parents', vi: 'Hướng dẫn cho học sinh và bố mẹ' }),
    ph('projects/ebook-5', 1600, 914, { en: '3D classroom', vi: 'Lớp học 3D' }),
  ],
  'Lecture Videos': [
    ph('projects/lecture-2', 1600, 1000, { en: 'A lecture video, module 2', vi: 'Video bài giảng, mô-đun 2' }),
  ],
  'Video Essay': [ph('projects/video-essay-1', 1600, 896, { en: 'A scene from the video', vi: 'Một cảnh trong video' })],
}

const top10 = 'Top 10 Tuổi Trẻ Startup Award 2026'
const top5 = 'Top 5 Science Initiative 2026 · VnExpress'

export const awardPhotos = {
  top10: [ph('awards/top10-a', 1600, 1200, top10), ph('awards/top10-b', 1200, 1600, top10)],
  top5: [ph('awards/top5-a', 1600, 1200, top5), ph('awards/top5-b', 1200, 1600, top5)],
  aspiring: [ph('awards/aspiring', 1600, 1132, 'Aspiring Youth Award')],
  aiRiser: [ph('awards/ai-riser', 1600, 1132, 'AI Riser Vietnam 2026')],
  firstPrize: [
    ph('awards/nckh1-khoa', 1200, 1600, { en: 'First prize — faculty level', vi: 'Giải Nhất — cấp Khoa' }),
    ph('awards/nckh1-truong', 1600, 1066, { en: 'First prize — university level, final round', vi: 'Giải Nhất — cấp Trường, vòng chung kết' }),
  ],
  secondPrize: [
    ph('awards/vnu2-a', 1200, 1600, { en: 'Second prize — VNU level', vi: 'Giải Nhì — cấp ĐHQGHN' }),
    ph('awards/vnu2-b', 1600, 1200, { en: 'Second prize — VNU level', vi: 'Giải Nhì — cấp ĐHQGHN' }),
  ],
  googleAi: [ph('awards/google-ai', 1600, 1236, 'Google AI Professional Certificate')],
  gemini: [ph('awards/gemini', 1600, 1236, 'Gemini Certified Student')],
  ba: [ph('awards/ba', 1600, 1236, 'Business Analysis Foundations')],
  photoshop: [ph('awards/photoshop', 1126, 796, 'Photoshop Mastery Course')],
}

// Liberal Technology, grouped. The first photo of each group goes on the card's photo pile.
export const experienceGroups: { group: Text; photos: Photo[] }[] = [
  {
    group: { en: 'Team', vi: 'Đội ngũ' },
    photos: [
      ph('experience/team-1', 1447, 817, 'Team iSchoolBus'),
      ph('experience/team-2', 1445, 1512, 'Team iSchoolBus'),
      ph('experience/team-3', 1457, 1522, 'Team iSchoolBus'),
    ],
  },
  { group: { en: 'Rewards', vi: 'Giải thưởng' }, photos: [...awardPhotos.top10, ...awardPhotos.top5] },
  {
    group: { en: 'Work', vi: 'Công việc' },
    photos: [
      ph('experience/features', 1600, 908, { en: '11 features in 2 weeks', vi: '11 tính năng trong 2 tuần' }),
      ph('experience/agent-1', 1230, 1030, { en: 'AI-agent automation', vi: 'Tự động hoá bằng AI agent' }),
      ph('experience/agent-2', 1235, 920, { en: 'AI-agent automation', vi: 'Tự động hoá bằng AI agent' }),
      ph('experience/agent-3', 1513, 637, { en: 'AI-agent automation', vi: 'Tự động hoá bằng AI agent' }),
      ph('experience/hubdocs', 1600, 907, 'Docs Hub'),
    ],
  },
  {
    group: { en: 'Training', vi: 'Đào tạo' },
    photos: [
      ph('experience/training-1', 900, 1600, { en: 'Training iSchoolBus — demo SchoolCare', vi: 'Đào tạo iSchoolBus — demo SchoolCare' }),
      ph('experience/training-2', 1600, 1220, { en: 'Training iSchoolBus — demo SchoolCare', vi: 'Đào tạo iSchoolBus — demo SchoolCare' }),
    ],
  },
  {
    group: { en: 'Moments', vi: 'Khoảnh khắc' },
    photos: [
      ph('experience/moment-1', 1600, 1200, { en: 'Weekend meeting + investor · party + cafe', vi: 'Họp cuối tuần + nhà đầu tư · liên hoan + cà phê' }),
      ph('experience/moment-2', 1600, 738, { en: 'Weekend meeting + investor · party + cafe', vi: 'Họp cuối tuần + nhà đầu tư · liên hoan + cà phê' }),
      ph('experience/moment-3', 1600, 1200, { en: 'Weekend meeting + investor · party + cafe', vi: 'Họp cuối tuần + nhà đầu tư · liên hoan + cà phê' }),
      ph('experience/moment-4', 1600, 1200, { en: 'Weekend meeting + investor · party + cafe', vi: 'Họp cuối tuần + nhà đầu tư · liên hoan + cà phê' }),
    ],
  },
]
