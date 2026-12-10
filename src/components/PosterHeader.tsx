import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

export default function PosterHeader() {
  const { t, lang } = useLang()
  return (
    <header className="ph" id="top">
      <div className="ph-labels">
        <span>{profile.label}</span>
        <span>{profile.year}</span>
      </div>

      <h1 className="ph-word" aria-label={`${t(ui.hello.portfolioOf)} ${profile.name}`}>
        <span aria-hidden="true">PORTF</span>
        <span className="ph-o" aria-hidden="true">
          <img src={profile.face} alt="" />
        </span>
        <span aria-hidden="true">LIO</span>
      </h1>

      <div className="ph-sign" aria-hidden="true">
        <svg className="ph-arrow" viewBox="0 0 40 60" fill="none">
          <path d="M14 4 C 6 14, 4 30, 12 44 C 16 50, 22 54, 34 55" />
          <path d="M6 13 L 14 3 L 21 12" />
        </svg>
        <span className="ph-signature">{profile.signature}</span>
        <span className="ph-motto">
          {ui.hello.motto}
          {lang === 'vi' && <small>{ui.hello.mottoVi}</small>}
        </span>
      </div>

      <div className="glyphs" aria-hidden="true">
        <span>✸</span>
        <span>✦</span>
        <span>♣</span>
      </div>
    </header>
  )
}
