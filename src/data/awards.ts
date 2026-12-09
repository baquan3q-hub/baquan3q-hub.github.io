// ✏️ Prizes and certificates. photos: shown in the lightbox when the stub is clicked (see gallery.ts).

import { awardPhotos, type Photo } from './gallery'

export type Award = { title: string; by: string; date: string; text: string; photos?: Photo[] }

export const prizes: Award[] = [
  {
    title: 'Top 10 Tuổi Trẻ Startup Award 2026',
    by: 'Infrastructure, Transport & Logistics',
    date: '2026',
    text: 'Top 10 with iSchoolBus as part of the Liberal Technology team.',
    photos: awardPhotos.top10,
  },
  {
    title: 'Business Initiative Award',
    by: 'VnExpress Science Initiative Contest 2026',
    date: 'Oct 2026',
    text: "Represented Liberal Technology; the company's urban school-bus solution won the Business Initiative award, under the direction of the Ministry of Science and Technology.",
    photos: awardPhotos.top5,
  },
  {
    title: 'Aspiring Youth Award',
    by: 'ActTNE: Green Intelligence Challenge · British Council',
    date: '2026',
    text: 'Recognised by the UK–Viet Nam EmpowerTNE Network for potential and contribution to an AI-powered adaptive learning platform.',
    photos: awardPhotos.aspiring,
  },
  {
    title: 'AI Riser Vietnam 2026',
    by: 'Google for Developers',
    date: 'Oct 2026',
    text: 'Recognised for dedication and creativity in building AI-powered products with Google AI tools.',
    photos: awardPhotos.aiRiser,
  },
  {
    title: 'First Prize — Student Research',
    by: 'Faculty & University level, VNU-UEd',
    date: '2026',
    text: 'Won first prize at both faculty and university levels for research on AI-powered personalised learning.',
    photos: awardPhotos.firstPrize,
  },
  {
    title: 'Second Prize — Student Research',
    by: 'VNU Hanoi level · 2025–2026 (team)',
    date: '2026',
    text: 'Second prize in Student Scientific Research at Vietnam National University, Hanoi level, as a team.',
    photos: awardPhotos.secondPrize,
  },
]

export const certificates: Award[] = [
  {
    title: 'Google AI Professional Certificate',
    by: 'Coursera',
    date: 'Feb 2026',
    text: '7 courses on applying AI to research, writing, content, data analysis and app building.',
    photos: awardPhotos.googleAi,
  },
  {
    title: 'Gemini Certified Student — University',
    by: 'Google for Education',
    date: 'Jan 2026',
    text: 'Core competencies for using Google AI effectively. Valid through 2029.',
    photos: awardPhotos.gemini,
  },
  {
    title: 'Business Analysis Foundations',
    by: 'LinkedIn Learning',
    date: 'Jan 2026',
    text: 'Core concepts and practices of business analysis.',
    photos: awardPhotos.ba,
  },
  {
    title: 'Photoshop Mastery Course',
    by: 'Unica',
    date: 'Jan 2026',
    text: 'Hands-on Photoshop for visual design and image editing.',
    photos: awardPhotos.photoshop,
  },
]
