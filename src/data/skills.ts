// ✏️ Tools (shown as app-icon tiles) and hard / soft skills.
// Text in { en: ..., vi: ... } changes with the EN / VI switch.

import type { L } from '../lib/i18n'

export type Tool = {
  name: string
  icon: string // official app icon in public/img/tools/ (square, 128px)
}

// The first 9 appear in the HELLO block (3 × 3); all appear in the Skills section.
// Icons come from each product's official website or brand mark.
export const tools: Tool[] = [
  { name: 'Notion', icon: '/img/tools/notion.webp' },
  { name: 'Claude Code', icon: '/img/tools/claude.webp' },
  { name: 'Google Workspace', icon: '/img/tools/google.webp' },
  { name: 'Figma', icon: '/img/tools/figma.webp' },
  { name: 'Canva', icon: '/img/tools/canva.webp' },
  { name: 'GitHub', icon: '/img/tools/github.svg' },
  { name: 'Antigravity IDE', icon: '/img/tools/antigravity.webp' },
  { name: 'Microsoft 365', icon: '/img/tools/microsoft365.webp' },
  { name: 'Trello', icon: '/img/tools/trello.svg' },
  { name: 'Draw.io', icon: '/img/tools/drawio.webp' },
  { name: 'CapCut', icon: '/img/tools/capcut.webp' },
  { name: 'ChatGPT · Codex', icon: '/img/tools/chatgpt.webp' },
  { name: 'Visual Paradigm Online', icon: '/img/tools/visualparadigm.webp' },
  { name: 'Supabase', icon: '/img/tools/supabase.svg' },
  { name: 'Vercel', icon: '/img/tools/vercel.svg' },
  { name: 'Google Flow (Veo)', icon: '/img/tools/flow.webp' },
  { name: 'Adobe Photoshop', icon: '/img/tools/photoshop.webp' },
]

export const hardSkills = {
  en: [
    'Requirement gathering & analysis',
    'Elicitation · user stories · user flows',
    'BRD · PRD · SRS · FRD',
    'UML · BPMN · FDD',
    'SQL · API & system integration (Basic)',
    'Wireframes & prototypes',
    'Agile / Scrum',
    'Testing & UAT (Basic)',
    'AI literacy · AI automation · AI workflows',
  ],
  vi: [
    'Thu thập & phân tích yêu cầu',
    'Khơi gợi yêu cầu · user story · luồng người dùng',
    'BRD · PRD · SRS · FRD',
    'UML · BPMN · FDD',
    'SQL · API & tích hợp hệ thống (cơ bản)',
    'Wireframe & prototype',
    'Agile / Scrum',
    'Kiểm thử & UAT (cơ bản)',
    'Hiểu biết AI · tự động hoá bằng AI · quy trình AI',
  ],
}

export const softSkills: { group: L; text: L }[] = [
  {
    group: { en: 'Communication', vi: 'Giao tiếp' },
    text: { en: 'Effective listening, speaking and writing.', vi: 'Lắng nghe, nói và viết hiệu quả.' },
  },
  {
    group: { en: 'Interpersonal', vi: 'Quan hệ' },
    text: { en: 'Teamwork, empathy and conflict resolution.', vi: 'Làm việc nhóm, thấu cảm và giải quyết mâu thuẫn.' },
  },
  {
    group: { en: 'Thinking', vi: 'Tư duy' },
    text: {
      en: 'Problem-solving, creativity, open-mindedness, growth mindset, analytical, critical and systems thinking.',
      vi: 'Giải quyết vấn đề, sáng tạo, cởi mở, tư duy phát triển, tư duy phân tích, phản biện và tư duy hệ thống.',
    },
  },
  {
    group: { en: 'Attitude', vi: 'Thái độ' },
    text: {
      en: 'Adaptable, flexible, proactive, resilient, disciplined and a quick self-learner.',
      vi: 'Thích nghi, linh hoạt, chủ động, resilience, kỷ luật và tự học nhanh.',
    },
  },
]
