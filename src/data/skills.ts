// ✏️ Tools (shown as app-icon tiles) and hard / soft skills.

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
]

export const hardSkills = [
  'Requirement gathering & analysis',
  'Elicitation · user stories · user flows',
  'BRD · PRD · SRS · FRD',
  'UML · BPMN · FDD',
  'SQL · API & system integration',
  'Wireframes & prototypes',
  'Agile / Scrum',
  'Testing & UAT',
  'AI literacy · AI automation · AI workflows',
]

export const softSkills: { group: string; text: string }[] = [
  { group: 'Communication', text: 'Effective listening, speaking and writing.' },
  { group: 'Interpersonal', text: 'Teamwork, empathy and conflict resolution.' },
  { group: 'Thinking', text: 'Problem-solving, creativity, critical and systems thinking.' },
  { group: 'Attitude', text: 'Adaptable, proactive, consistent, quick self-learner.' },
]
