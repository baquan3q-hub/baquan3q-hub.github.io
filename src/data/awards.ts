// ✏️ Prizes and certificates. photos: shown in the lightbox when the stub is clicked (see gallery.ts).
// Text in { en: ..., vi: ... } changes with the EN / VI switch.

import type { L } from '../lib/i18n'
import { awardPhotos, type Photo } from './gallery'

export type Award = { title: L; by: L; date: L; text: L; photos?: Photo[] }

export const prizes: Award[] = [
  {
    title: { en: 'Top 10 Tuổi Trẻ Startup Award 2026', vi: 'Top 10 Tuổi Trẻ Startup Award 2026' },
    by: { en: 'Infrastructure, Transport & Logistics', vi: 'Hạ tầng, Giao thông & Logistics' },
    date: { en: '2026', vi: '2026' },
    text: {
      en: 'Top 10 with iSchoolBus as part of the Liberal Technology team.',
      vi: 'Lọt Top 10 cùng iSchoolBus, với tư cách thành viên đội Liberal Technology.',
    },
    photos: awardPhotos.top10,
  },
  {
    title: { en: 'Business Initiative Award', vi: 'Giải Sáng kiến Doanh nghiệp' },
    by: { en: 'VnExpress Science Initiative Contest 2026', vi: 'Cuộc thi Sáng kiến Khoa học VnExpress 2026' },
    date: { en: 'Oct 2026', vi: '10/2026' },
    text: {
      en: "Represented Liberal Technology; the company's urban school-bus solution won the Business Initiative award, under the direction of the Ministry of Science and Technology.",
      vi: 'Đại diện Liberal Technology; giải pháp xe đưa đón học sinh đô thị của công ty đạt giải Sáng kiến Doanh nghiệp, dưới sự chỉ đạo của Bộ Khoa học và Công nghệ.',
    },
    photos: awardPhotos.top5,
  },
  {
    title: { en: 'Aspiring Youth Award', vi: 'Giải Aspiring Youth' },
    by: {
      en: 'ActTNE: Green Intelligence Challenge · British Council',
      vi: 'ActTNE: Green Intelligence Challenge · British Council',
    },
    date: { en: '2026', vi: '2026' },
    text: {
      en: 'Recognised by the UK–Viet Nam EmpowerTNE Network for potential and contribution to an AI-powered adaptive learning platform.',
      vi: 'Được Mạng lưới EmpowerTNE Anh – Việt ghi nhận về tiềm năng và đóng góp cho một nền tảng học tập thích ứng bằng AI.',
    },
    photos: awardPhotos.aspiring,
  },
  {
    title: { en: 'AI Riser Vietnam 2026', vi: 'AI Riser Vietnam 2026' },
    by: { en: 'Google for Developers', vi: 'Google for Developers' },
    date: { en: 'Oct 2026', vi: '10/2026' },
    text: {
      en: 'Recognised for dedication and creativity in building AI-powered products with Google AI tools.',
      vi: 'Được ghi nhận về sự tận tâm và sáng tạo khi xây dựng sản phẩm AI bằng các công cụ Google AI.',
    },
    photos: awardPhotos.aiRiser,
  },
  {
    title: { en: 'First Prize — Student Research', vi: 'Giải Nhất — Nghiên cứu khoa học sinh viên' },
    by: { en: 'Faculty & University level, VNU-UEd', vi: 'Cấp Khoa & cấp Trường, ĐH Giáo dục – ĐHQGHN' },
    date: { en: '2026', vi: '2026' },
    text: {
      en: 'Won first prize at both faculty and university levels for research on AI-powered personalised learning.',
      vi: 'Đạt giải Nhất ở cả cấp Khoa và cấp Trường với nghiên cứu về học tập cá nhân hoá bằng AI.',
    },
    photos: awardPhotos.firstPrize,
  },
  {
    title: { en: 'Second Prize — Student Research', vi: 'Giải Nhì — Nghiên cứu khoa học sinh viên' },
    by: { en: 'VNU Hanoi level · 2025–2026 (team)', vi: 'Cấp ĐHQG Hà Nội · 2025–2026 (nhóm)' },
    date: { en: '2026', vi: '2026' },
    text: {
      en: 'Second prize in Student Scientific Research at Vietnam National University, Hanoi level, as a team.',
      vi: 'Giải Nhì Nghiên cứu khoa học sinh viên cấp Đại học Quốc gia Hà Nội, theo nhóm.',
    },
    photos: awardPhotos.secondPrize,
  },
]

export const certificates: Award[] = [
  {
    title: { en: 'Google AI Professional Certificate', vi: 'Chứng chỉ Google AI Professional' },
    by: { en: 'Coursera', vi: 'Coursera' },
    date: { en: 'Feb 2026', vi: '02/2026' },
    text: {
      en: '7 courses on applying AI to research, writing, content, data analysis and app building.',
      vi: '7 khoá học về ứng dụng AI trong nghiên cứu, viết, sáng tạo nội dung, phân tích dữ liệu và xây dựng ứng dụng.',
    },
    photos: awardPhotos.googleAi,
  },
  {
    title: { en: 'Gemini Certified Student — University', vi: 'Gemini Certified Student — Đại học' },
    by: { en: 'Google for Education', vi: 'Google for Education' },
    date: { en: 'Jan 2026', vi: '01/2026' },
    text: {
      en: 'Core competencies for using Google AI effectively. Valid through 2029.',
      vi: 'Năng lực cốt lõi để sử dụng Google AI hiệu quả. Hiệu lực đến năm 2029.',
    },
    photos: awardPhotos.gemini,
  },
  {
    title: { en: 'Business Analysis Foundations', vi: 'Business Analysis Foundations' },
    by: { en: 'LinkedIn Learning', vi: 'LinkedIn Learning' },
    date: { en: 'Jan 2026', vi: '01/2026' },
    text: {
      en: 'Core concepts and practices of business analysis.',
      vi: 'Các khái niệm và thực hành cốt lõi của phân tích nghiệp vụ.',
    },
    photos: awardPhotos.ba,
  },
  {
    title: { en: 'Photoshop Mastery Course', vi: 'Khoá học Photoshop Mastery' },
    by: { en: 'Unica', vi: 'Unica' },
    date: { en: 'Jan 2026', vi: '01/2026' },
    text: {
      en: 'Hands-on Photoshop for visual design and image editing.',
      vi: 'Thực hành Photoshop cho thiết kế hình ảnh và chỉnh sửa ảnh.',
    },
    photos: awardPhotos.photoshop,
  },
]
