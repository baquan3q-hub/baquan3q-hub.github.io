import { createContext, useContext } from 'react'

// Two languages, no library. The provider lives in components/LangProvider.tsx.
// Any text that changes with the language is stored as
// { en: ..., vi: ... } (type L) and read with t(...) from useLang().

export type Lang = 'en' | 'vi'
export type L<T = string> = { en: T; vi: T }
/** Plain text (same in both languages) or a translated pair. */
export type Text = string | L<string>

export const LANG_KEY = 'lang'
export const TITLE: L = {
  en: 'Bùi Anh Quân · Portfolio 2026',
  vi: 'Bùi Anh Quân · Portfolio 2026 · Hồ sơ năng lực',
}

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'vi'

/** ?lang=vi in the link → saved choice → browser language → English. */
export function firstLang(): Lang {
  try {
    const q = new URLSearchParams(location.search).get('lang')
    if (isLang(q)) return q
    const saved = localStorage.getItem(LANG_KEY)
    if (isLang(saved)) return saved
  } catch {
    // storage can be blocked (private mode); fall through
  }
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en'
}

export type LangCtx = {
  lang: Lang
  setLang: (l: Lang) => void
  /** Pick the current language from a pair; plain values pass through. */
  t: <T>(v: T | L<T>) => T
}

export const LangContext = createContext<LangCtx | null>(null)

export function isPair<T>(v: T | L<T>): v is L<T> {
  return typeof v === 'object' && v !== null && !Array.isArray(v) && 'en' in v && 'vi' in v
}

export function useLang(): LangCtx {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** '2025-10' → 'Oct 2025' / '10/2025'. */
export function formatMonth(ym: string, lang: Lang) {
  const [y, m] = ym.split('-')
  return lang === 'en' ? `${MONTHS_EN[Number(m) - 1]} ${y}` : `${m}/${y}`
}

/** A start–end range; end null = still running. Same-year ranges drop the first year. */
export function formatRange(start: string, end: string | null, lang: Lang) {
  const now = lang === 'en' ? 'Present' : 'Nay'
  if (end === start) return formatMonth(start, lang)
  if (!end) return `${formatMonth(start, lang)} – ${now}`
  const [sy, sm] = start.split('-')
  const sameYear = sy === end.split('-')[0]
  const from = !sameYear ? formatMonth(start, lang) : lang === 'en' ? MONTHS_EN[Number(sm) - 1] : sm
  return `${from} – ${formatMonth(end, lang)}`
}
