// ✏️ Tools (shown as app-icon tiles) and hard / soft skills.
// Text in { en: ..., vi: ... } changes with the EN / VI switch.

import type { L } from '../lib/i18n'

export type Tool = {
  name: string
  icon: string // official app icon in public/img/tools/ (square, 128px)
}

// All tools, in the order of toolGroups below (Skills section).
// Icons come from each product's official website or brand mark.
export const tools: Tool[] = [
  // Planning & docs
  { name: 'Notion', icon: '/img/tools/notion.webp' },
  { name: 'Trello', icon: '/img/tools/trello.svg' },
  { name: 'Google Workspace', icon: '/img/tools/google.webp' },
  { name: 'Microsoft 365', icon: '/img/tools/microsoft365.webp' },
  // Analysis & modelling
  { name: 'Draw.io', icon: '/img/tools/drawio.webp' },
  { name: 'Visual Paradigm Online', icon: '/img/tools/visualparadigm.webp' },
  { name: 'Miro', icon: '/img/tools/miro.svg' },
  // Design
  { name: 'Figma', icon: '/img/tools/figma.webp' },
  { name: 'Canva', icon: '/img/tools/canva.webp' },
  { name: 'Adobe Photoshop', icon: '/img/tools/photoshop.webp' },
  // Collaboration
  { name: 'Slack', icon: '/img/tools/slack.svg' },
  { name: 'Linear', icon: '/img/tools/linear.svg' },
  // AI & Production
  { name: 'Claude Code', icon: '/img/tools/claude.webp' },
  { name: 'ChatGPT · Codex', icon: '/img/tools/chatgpt.webp' },
  { name: 'Antigravity IDE', icon: '/img/tools/antigravity.webp' },
  { name: 'GitHub', icon: '/img/tools/github.svg' },
  { name: 'Supabase', icon: '/img/tools/supabase.svg' },
  { name: 'Vercel', icon: '/img/tools/vercel.svg' },
  // Video
  { name: 'CapCut', icon: '/img/tools/capcut.webp' },
  { name: 'Google Flow (Veo)', icon: '/img/tools/flow.webp' },
]

const pick = (names: string[]) =>
  names.map((n) => {
    const tool = tools.find((x) => x.name === n)
    if (!tool) throw new Error(`Unknown tool: ${n}`)
    return tool
  })

/** Skills section: tools grouped so related ones sit side by side.
 *  Order packs into two rows on desktop: 4 + 3 + 3, then 2 + 6 + 2. */
export const toolGroups: { label: L; tools: Tool[] }[] = [
  {
    label: { en: 'Planning & docs', vi: 'Quản lý & tài liệu' },
    tools: pick(['Notion', 'Trello', 'Google Workspace', 'Microsoft 365']),
  },
  { label: { en: 'Analysis & modelling', vi: 'Phân tích & mô hình' }, tools: pick(['Draw.io', 'Visual Paradigm Online', 'Miro']) },
  { label: { en: 'Design', vi: 'Thiết kế' }, tools: pick(['Figma', 'Canva', 'Adobe Photoshop']) },
  { label: { en: 'Collaboration', vi: 'Cộng tác' }, tools: pick(['Slack', 'Linear']) },
  {
    label: { en: 'AI & Production', vi: 'AI & Production' },
    tools: pick(['Claude Code', 'ChatGPT · Codex', 'Antigravity IDE', 'GitHub', 'Supabase', 'Vercel']),
  },
  { label: { en: 'Video', vi: 'Video' }, tools: pick(['CapCut', 'Google Flow (Veo)']) },
]

/** The 3 × 3 tool tiles in the HELLO block (kept in their original order). */
export const helloTools = pick([
  'Notion',
  'Claude Code',
  'Google Workspace',
  'Figma',
  'Canva',
  'GitHub',
  'Antigravity IDE',
  'Microsoft 365',
  'Miro',
])

export const hardSkills = {
  en: [
    'Requirement gathering & analysis',
    'Elicitation · user stories · user flows',
    'BRD · PRD · SRS · FRD',
    'UML · BPMN · FDD',
    'SQL · API & system integration (Basic)',
    'Wireframes & prototypes',
    'Human-centred design',
    'Agile / Scrum',
    'Testing & UAT (Basic)',
    'Training & user onboarding',
    'AI literacy · AI automation · AI workflows',
  ],
  vi: [
    'Thu thập & phân tích yêu cầu',
    'Khơi gợi yêu cầu · user story · luồng người dùng',
    'BRD · PRD · SRS · FRD',
    'UML · BPMN · FDD',
    'SQL · API & tích hợp hệ thống (cơ bản)',
    'Wireframe & prototype',
    'Thiết kế lấy con người làm trung tâm (human-centred design)',
    'Agile / Scrum',
    'Kiểm thử & UAT (cơ bản)',
    'Đào tạo & hướng dẫn người dùng (training · onboarding)',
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
      en: 'Product, systems, analytical and creative thinking; a growth mindset and open-mindedness; curiosity and lifelong learning.',
      vi: 'Tư duy sản phẩm, hệ thống, phân tích, sáng tạo; tư duy phát triển và cởi mở; tò mò và học tập suốt đời.',
    },
  },
  {
    group: { en: 'Attitude', vi: 'Thái độ' },
    text: {
      en: 'Adaptable, flexible, proactive, resilient, disciplined and a quick self-learner.',
      vi: 'Thích nghi, linh hoạt, chủ động, bền bỉ, kỷ luật và tự học nhanh.',
    },
  },
]
