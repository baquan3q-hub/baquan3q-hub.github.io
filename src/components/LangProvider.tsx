import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { firstLang, isPair, LANG_KEY, LangContext, TITLE, type L, type Lang, type LangCtx } from '../lib/i18n'

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(firstLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(LANG_KEY, l)
      // keep a shared link in step with what is on screen
      const url = new URL(location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', l)
        history.replaceState(history.state, '', url)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = TITLE[lang]
  }, [lang])

  const value = useMemo<LangCtx>(
    () => ({ lang, setLang, t: <T,>(v: T | L<T>) => (isPair(v) ? v[lang] : v) }),
    [lang, setLang],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
