import { useLang, type Lang } from '../lib/i18n'
import { ui } from '../data/ui'

const options: { lang: Lang; label: string; full: string }[] = [
  { lang: 'en', label: 'EN', full: 'English' },
  { lang: 'vi', label: 'VI', full: 'Tiếng Việt' },
]

/** Small ink pill in the top-right corner: EN | VI. Always visible. */
export default function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={t(ui.lang)}>
      <span className="lang-thumb" data-lang={lang} aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-pressed={lang === o.lang}
          aria-label={o.full}
          title={o.full}
          onClick={() => setLang(o.lang)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
