// ✏️ Tools (shown as app-icon tiles) and hard / soft skills.

export type Tool = {
  name: string
  icon: string // official app icon in public/img/tools/ (square, 128px)
}

// The first 6 appear in the HELLO block; all appear in the Skills section.
// Icons were taken from each product's official website.
export const tools: Tool[] = [
  { name: 'Notion', icon: '/img/tools/notion.webp' },
  { name: 'Claude Code', icon: '/img/tools/claude.webp' },
  { name: 'Google Workspace', icon: '/img/tools/google.webp' },
  { name: 'Figma', icon: '/img/tools/figma.webp' },
  { name: 'Canva', icon: '/img/tools/canva.webp' },
  { name: 'GitHub', icon: '/img/tools/github.svg' },
  { name: 'Antigravity IDE', icon: '/img/tools/antigravity.webp' },
  { name: 'Draw.io', icon: '/img/tools/drawio.webp' },
  { name: 'CapCut', icon: '/img/tools/capcut.webp' },
  { name: 'ChatGPT · Codex', icon: '/img/tools/chatgpt.webp' },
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
