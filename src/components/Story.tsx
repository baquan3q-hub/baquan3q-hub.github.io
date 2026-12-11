import { Fragment } from 'react'
import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { certificates, prizes, type Award } from '../data/awards'
import { hardSkills, softSkills, toolGroups } from '../data/skills'
import { experienceGroups } from '../data/gallery'
import { useLightbox } from '../lib/lightbox'
import { tornClip } from '../lib/torn'
import ToolTile from './ToolTile'
import TypeHeading from './TypeHeading'
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons'
import { ui } from '../data/ui'
import { useLang, type Text } from '../lib/i18n'

/** '**word**' in data text renders bold. */
const rich = (text: string) =>
  text.split(/\*\*(.+?)\*\*/).map((part, k) => (k % 2 ? <b key={k}>{part}</b> : part))

const xpPhotos = experienceGroups.flatMap((g) => g.photos)
const pileTilts = [-6, 4, -3, 7, -4]
const keyOf = (v: Text) => (typeof v === 'string' ? v : v.en)
// One cover per group; index = where that group starts in xpPhotos.
const covers = experienceGroups.map((g, k) => ({
  group: g.group,
  photo: g.photos[0],
  index: experienceGroups.slice(0, k).reduce((sum, x) => sum + x.photos.length, 0),
}))

function PhotoPile() {
  const { t } = useLang()
  const open = useLightbox()
  const more = xpPhotos.length - covers.length
  return (
    <div className="ph-pile" role="group" aria-label={t(ui.xp.pile)}>
      {covers.map((c, k) => (
        <button
          key={keyOf(c.group)}
          style={{ '--r': `${pileTilts[k]}deg` } as React.CSSProperties}
          onClick={() => open(xpPhotos, c.index)}
          aria-label={`${t(ui.awards.view)}: ${t(c.group)}`}
        >
          {k % 2 === 0 && <span className="tape" aria-hidden="true" />}
          <img src={c.photo.thumb} alt="" loading="lazy" decoding="async" />
          <span className="pile-label">{t(c.group)}</span>
        </button>
      ))}
      <button className="ph-more" onClick={() => open(xpPhotos, 0)} aria-label={`${t(ui.awards.view)} ${xpPhotos.length} ${t(ui.lightbox.photo).toLowerCase()}`}>
        +{more}
      </button>
    </div>
  )
}

export function Experience() {
  const { t } = useLang()
  const ed = profile.education
  const heading = t(ui.heading.experience)
  return (
    <section className="sec" id="experience" aria-labelledby="xp-title">
      <TypeHeading key={heading} id="xp-title" text={heading} />
      <div className="xp-grid">
        {experience.map((x) => (
          <article key={x.company} className="paper-card reveal" data-reveal="drop" style={{ '--tilt': '-1deg' } as React.CSSProperties}>
            <span className="tape tape-l" aria-hidden="true" />
            <span className="tape tape-r" aria-hidden="true" />
            <header className="card-head">
              <img src={x.logo} alt={`${t(ui.xp.logo)} ${x.company}`} width="56" height="56" />
              <div>
                <h3 className="h-md">{x.company}</h3>
                <p className="muted">
                  {t(x.role)} · <span className="hand-red">{t(x.period)}</span>
                </p>
              </div>
            </header>
            <ul className="stars">
              {t(x.rewards).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <ol className="numbered">
              {t(x.achievements).map((a) => (
                <li key={a}>{rich(a)}</li>
              ))}
            </ol>
            <p className="xp-takeaway">{rich(t(x.takeaway))}</p>
            <PhotoPile />
          </article>
        ))}

        <article className="paper-card reveal" data-reveal="drop" style={{ '--tilt': '1.5deg' } as React.CSSProperties}>
          <span className="tape tape-c" aria-hidden="true" />
          <header className="card-head">
            <img src={ed.logo} alt="VNU logo" width="56" height="56" />
            <div>
              <h3 className="h-md">{t(ui.xp.education)}</h3>
              <p className="muted">
                {t(ed.years)} · <span className="hand-red">GPA {ed.gpa}</span>
              </p>
            </div>
          </header>
          <p className="strong">{t(ed.degree)}</p>
          <p className="muted">{t(ed.school)}</p>
          <ul className="ticks">
            {t(ed.notes).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="about-note">
            {t(profile.about).map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

function Stub({ a, i, dark }: { a: Award; i: number; dark?: boolean }) {
  const { t, lang } = useLang()
  const open = useLightbox()
  const photos = a.photos ?? []
  const title = t(a.title)
  const many = lang === 'en' ? ` ${photos.length} photos` : ` ${photos.length} ảnh`
  const body = (
    <>
      <div className="stub-main">
        <h3>{title}</h3>
        <p className="stub-by">{t(a.by)}</p>
        <p className="stub-text">{t(a.text)}</p>
        {photos.length > 0 && (
          <span className="stub-photo" aria-hidden="true">
            <span className="stub-thumb">
              <img src={photos[0].thumb} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="stub-view">
              {t(ui.awards.view)}{photos.length > 1 ? many : ''} ↗
            </span>
          </span>
        )}
      </div>
      <div className="stub-side">
        <span>{t(a.date)}</span>
      </div>
    </>
  )
  const cls = `stub reveal ${dark ? 'stub-dark' : ''}`
  const side = i % 2 ? 'slide-r' : 'slide-l'
  if (!photos.length) return <article className={cls} data-reveal={side}>{body}</article>
  return (
    <button className={`${cls} stub-btn`} data-reveal={side} onClick={() => open(photos)} aria-label={`${title}: ${t(ui.awards.view)} ${photos.length > 1 ? t(ui.lightbox.photo).toLowerCase() : t(ui.awards.certificate)}`}>
      {body}
    </button>
  )
}

export function Awards() {
  const { t } = useLang()
  const heading = t(ui.heading.awards)
  return (
    <section className="sec" id="awards" aria-labelledby="aw-title">
      <TypeHeading key={heading} id="aw-title" text={heading} />
      <p className="hand-note">{t(ui.awards.prizes)}</p>
      <div className="stub-grid">
        {prizes.map((a, i) => (
          <Stub key={a.title.en} a={a} i={i} dark />
        ))}
      </div>
      <p className="hand-note">{t(ui.awards.certs)}</p>
      <div className="stub-grid">
        {certificates.map((a, i) => (
          <Stub key={a.title.en} a={a} i={i} />
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  const { t } = useLang()
  const heading = t(ui.heading.skills)
  return (
    <section className="sec" id="skills" aria-labelledby="sk-title">
      <TypeHeading key={heading} id="sk-title" text={heading} />
      {/* related tools sit side by side, under a small hand-written label */}
      <div className="sk-groups">
        {toolGroups.map((g) => (
          <div
            key={g.label.en}
            className="sk-group"
            role="group"
            aria-label={t(g.label)}
            style={{ '--n': g.tools.length } as React.CSSProperties}
          >
            <p className="sk-label">{t(g.label)}</p>
            <div className="sk-tools">
              {g.tools.map((tool) => (
                <div key={tool.name} className="sk-tool reveal" data-reveal="pop">
                  <ToolTile tool={tool} big />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="sk-grid">
        <div>
          <p className="hand-note">{t(ui.skills.hard)}</p>
          <ul className="hard">
            {t(hardSkills).map((s, i) => (
              // keyed by the English text, so switching language keeps the (already revealed) rows
              <li key={hardSkills.en[i]} className="reveal" data-reveal="up">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="notes">
          {softSkills.map((s, i) => (
            <div key={s.group.en} className="sticky reveal" data-reveal="slap" style={{ '--tilt': `${[-3, 2, -1, 3][i]}deg` } as React.CSSProperties}>
              <b>{t(s.group)}</b>
              <p>{t(s.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const contactClip = tornClip(42, { amp: 18 })

export function Contact() {
  const { t } = useLang()
  const words = t(ui.contact.words)
  return (
    <div className="reveal" data-reveal="tear">
      <div className="tear-clip">
        <section className="contact" id="contact" aria-labelledby="ct-title" style={{ clipPath: contactClip }}>
          <div className="mq mq-slow" aria-hidden="true">
            <div className="mq-track">
              {[0, 1].map((k) => (
                <div className="mq-group" key={k}>
                  {words.map((w) => (
                    <Fragment key={w}>
                      <span className="mq-word">{w}</span>
                      <span className="mq-glyph">✸</span>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="contact-body">
            <h2 id="ct-title" className="sr-only">{t(ui.contact.title)}</h2>
            <p className="contact-lead">{rich(t(ui.contact.lead))}</p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <MailIcon /> {profile.email}
              </a>
              <a href={`tel:+84${profile.phone.slice(1)}`}>
                <PhoneIcon /> {profile.phone}
              </a>
              {profile.socials.linkedin && (
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon /> LinkedIn
                </a>
              )}
              <a href={profile.socials.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            </div>
            <p className="contact-loc">{profile.location}</p>
          </div>
        </section>
      </div>
    </div>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="foot">
      <span>© {profile.year} {profile.name}</span>
      <span className="hand">{t(ui.footer.made)}</span>
      <a href="#top">{t(ui.footer.top)}</a>
    </footer>
  )
}
