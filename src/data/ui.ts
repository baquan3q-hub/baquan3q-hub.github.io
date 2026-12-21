// ✏️ Interface text (menus, headings, small notes, button labels) in both languages.
// Content (projects, experience, awards…) lives in the other files in src/data/.
// "PORTFOLIO" and "HELLO" stay in English on purpose: they are part of the poster artwork.

import type { L } from '../lib/i18n'

export const ui = {
  nav: {
    work: { en: 'Work', vi: 'Dự án' },
    experience: { en: 'Experience', vi: 'Kinh nghiệm' },
    awards: { en: 'Awards', vi: 'Giải thưởng' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
    label: { en: 'Sections', vi: 'Các mục' },
  },
  skip: { en: 'Skip to projects', vi: 'Đến phần dự án' },
  lang: { en: 'Language', vi: 'Ngôn ngữ' },

  heading: {
    work: { en: 'THE WORK', vi: 'DỰ ÁN' },
    experience: { en: 'EXPERIENCE', vi: 'KINH NGHIỆM' },
    awards: { en: 'AWARDS', vi: 'GIẢI THƯỞNG' },
    skills: { en: 'SKILLS', vi: 'KỸ NĂNG' },
  },

  hello: {
    portfolioOf: { en: 'Portfolio of', vi: 'Portfolio của' },
    photoOf: { en: 'Photo of', vi: 'Ảnh của' },
    education: { en: 'EDUCATION', vi: 'HỌC VẤN' },
    skills: { en: 'SKILLS', vi: 'CÔNG CỤ' },
    experience: { en: 'EXPERIENCE', vi: 'KINH NGHIỆM' },
    club: { en: 'Student club', vi: 'CLB sinh viên' },
    clubRole: { en: 'Leader', vi: 'Leader' },
    clubName: { en: 'Educational Technology Club', vi: 'CLB Công nghệ Giáo dục' },
    // motto under the signature: the English line stays in both languages; vi adds a small translation
    motto: 'good things take time ✦',
    mottoVi: 'điều tốt đẹp cần thời gian',
    portraitHint: {
      en: 'Portrait: drag to move, drag a corner to resize, double-click to reset',
      vi: 'Ảnh chân dung: kéo để di chuyển, kéo góc để đổi cỡ, nhấp đúp để đặt lại',
    },
  },

  work: {
    note: { en: 'click a photo to open the case study ↓', vi: 'bấm vào ảnh để xem chi tiết dự án ↓' },
    open: { en: 'open case study', vi: 'xem chi tiết dự án' },
    now: { en: 'now', vi: 'nay' },
    problem: { en: 'the problem ↓', vi: 'vấn đề ↓' },
    thinking: { en: 'how I approached it ↓', vi: 'cách mình tư duy & giải quyết ↓' },
    ai: { en: 'how I used AI ↓', vi: 'mình dùng AI thế nào ↓' },
    outcome: { en: 'outcome ↓', vi: 'kết quả ↓' },
    // sub-projects inside one card (Project.parts)
    parts: { en: 'the two projects ↓', vi: 'hai dự án ↓' },
    partWeb: { en: 'Web', vi: 'Web' },
    partGit: { en: 'GitHub', vi: 'GitHub' },
    partVideo: { en: 'Watch video', vi: 'Xem video' },
    close: { en: 'Close', vi: 'Đóng' },
    photos: { en: 'Project photos', vi: 'Ảnh dự án' },
    // the two tabs under THE WORK; the first one is shown by default
    tabs: { en: 'Project groups', vi: 'Nhóm dự án' },
    tabProduct: { en: 'Product & BA', vi: 'Sản phẩm & BA' },
    tabLearning: { en: 'Learning Design', vi: 'Thiết kế học liệu' },
    learningNote: {
      en: 'my second path: designing learning materials with ADDIE, multimedia learning, cognitive load and UDL ↓',
      vi: 'hướng thứ hai của mình: thiết kế học liệu dựa trên ADDIE, học tập đa phương tiện, tải nhận thức và UDL ↓',
    },
    more: { en: 'More', vi: 'Xem thêm' }, // shown only when a tab has more than 8 projects
    wip: { en: 'In progress', vi: 'Đang làm' },
    doing: { en: 'what I am doing now ↓', vi: 'mình đang làm gì ↓' },
  },

  xp: {
    logo: { en: 'logo', vi: 'logo' },
    pile: { en: 'Photos from Liberal Technology', vi: 'Ảnh tại Liberal Technology' },
    education: { en: 'EDUCATION', vi: 'HỌC VẤN' },
  },

  awards: {
    prizes: { en: 'competition prizes ✸', vi: 'giải thưởng cuộc thi ✸' },
    certs: { en: 'courses & certificates ✦', vi: 'khoá học & chứng chỉ ✦' },
    view: { en: 'view', vi: 'xem' },
    certificate: { en: 'certificate', vi: 'chứng chỉ' },
  },

  skills: {
    hard: { en: 'hard skills ↓', vi: 'kỹ năng chuyên môn ↓' },
  },

  contact: {
    title: { en: 'Contact', vi: 'Liên hệ' },
    words: { en: ["LET'S TALK", 'CONTACT', "LET'S BUILD"], vi: ['TRÒ CHUYỆN NHÉ', 'LIÊN HỆ', 'CÙNG XÂY DỰNG'] },
    lead: {
      en: 'Open to **Business Analyst** and **Product** internships & roles — especially in **EdTech** and **Software**.',
      vi: 'Sẵn sàng cho vị trí thực tập và công việc **Business Analyst**, **Product** — nhất là trong lĩnh vực **EdTech** và **phần mềm**.',
    },
  },

  footer: {
    made: { en: 'made with ♣ + Claude Code', vi: 'làm bằng ♣ + Claude Code' },
    top: { en: 'back to top ↑', vi: 'lên đầu trang ↑' },
  },

  lightbox: {
    label: { en: 'Photo viewer', vi: 'Xem ảnh' },
    close: { en: 'Close photo viewer', vi: 'Đóng khung xem ảnh' },
    prev: { en: 'Previous photo', vi: 'Ảnh trước' },
    next: { en: 'Next photo', vi: 'Ảnh sau' },
    photo: { en: 'Photo', vi: 'Ảnh' },
    of: { en: 'of', vi: '/' },
  },
}

/** Where a project came from, so overlapping dates make sense at a glance. */
export const contexts = {
  personal: { en: 'Personal product', vi: 'Sản phẩm cá nhân' },
  course: { en: 'Course project', vi: 'Đồ án môn học' },
  courseTeam: { en: 'Course project · team', vi: 'Đồ án môn học · nhóm' },
  research: { en: 'Student research · team', vi: 'Nghiên cứu khoa học · nhóm' },
  side: { en: 'Side project', vi: 'Dự án cá nhân' },
  probono: { en: 'Pro-bono project', vi: 'Dự án hỗ trợ (phi lợi nhuận)' },
  work: { en: 'Work · Liberal Technology', vi: 'Công việc · Liberal Technology' },
  team: { en: 'Team project', vi: 'Dự án nhóm' },
  collab: { en: 'Collaboration · HNUE lecturer', vi: 'Hợp tác · giảng viên ĐHSP Hà Nội' },
  faculty: { en: 'Research · with a faculty lecturer', vi: 'Nghiên cứu · cùng giảng viên khoa' },
  build: { en: 'Research & build', vi: 'Nghiên cứu & xây dựng' },
} satisfies Record<string, L>

export type ContextKey = keyof typeof contexts

/** Project tags. Anything missing here shows as written. */
export const tagNames: Record<string, string> = {
  Strategy: 'Chiến lược',
  'Project Management': 'Quản lý dự án',
  'Problem Solving': 'Giải quyết vấn đề',
  Research: 'Nghiên cứu',
  'Website Design': 'Thiết kế web',
  Writing: 'Viết tài liệu',
  'Data Analytics': 'Phân tích dữ liệu',
  Communication: 'Giao tiếp',
  Reporting: 'Báo cáo',
  'Graphic Design': 'Thiết kế đồ hoạ',
  'Video Editing': 'Dựng video',
  'AI Workflow': 'Quy trình AI',
  'User Research': 'Nghiên cứu người dùng',
  'Instructional Design': 'Thiết kế học liệu',
  Storyboard: 'Kịch bản học liệu',
}
