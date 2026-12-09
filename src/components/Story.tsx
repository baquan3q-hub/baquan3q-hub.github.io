import { Fragment } from 'react'
import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { certificates, prizes, type Award } from '../data/awards'
import { hardSkills, softSkills, tools } from '../data/skills'
import { experienceGroups } from '../data/gallery'
import { useLightbox } from '../lib/lightbox'
import { tornClip } from '../lib/torn'
import ToolTile from './ToolTile'
import TypeHeading from './TypeHeading'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

/** '**word**' in data text renders bold. */
const rich = (text: string) =>
  text.split(/\*\*(.+?)\*\*/).map((part, k) => (k % 2 ? <b key={k}>{part}</b> : part))

const xpPhotos = experienceGroups.flatMap((g) => g.photos)
const pileTilts = [-6, 4, -3, 7, -4]
// One cover per group; index = where that group starts in xpPhotos.
const covers = experienceGroups.map((g, k) => ({
  group: g.group,
  photo: g.photos[0],
  index: experienceGroups.slice(0, k).reduce((sum, x) => sum + x.photos.length, 0),
}))

function PhotoPile() {
  const open = useLightbox()
  const more = xpPhotos.length - covers.length
  return (
    <div className="ph-pile" role="group" aria-label="Photos from Liberal Technology">
      {covers.map((c, k) => (
        <button
          key={c.group}
          style={{ '--r': `${pileTilts[k]}deg` } as React.CSSProperties}
          onClick={() => open(xpPhotos, c.index)}
          aria-label={`View ${c.group} photos`}
        >
          {k % 2 === 0 && <span className="tape" aria-hidden="true" />}
          <img src={c.photo.thumb} alt="" loading="lazy" decoding="async" />
          <span className="pile-label">{c.group}</span>
        </button>
      ))}
      <button className="ph-more" onClick={() => open(xpPhotos, 0)} aria-label={`View all ${xpPhotos.length} photos`}>
        +{more}
      </button>
    </div>
  )
}

export function Experience() {
  const ed = profile.education
  return (
    <section className="sec" id="experience" aria-labelledby="xp-title">
      <TypeHeading id="xp-title" text="EXPERIENCE" />
      <div className="xp-grid">
        {experience.map((x) => (
          <article key={x.company} className="paper-card reveal" data-reveal="drop" style={{ '--tilt': '-1deg' } as React.CSSProperties}>
            <span className="tape tape-l" aria-hidden="true" />
            <span className="tape tape-r" aria-hidden="true" />
            <header className="card-head">
              <img src={x.logo} alt={`${x.company} logo`} width="56" height="56" />
              <div>
                <h3 className="h-md">{x.company}</h3>
                <p className="muted">
                  {x.role} · <span className="hand-red">{x.period}</span>
                </p>
              </div>
            </header>
            <ul className="stars">
              {x.rewards.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <ol className="numbered">
              {x.achievements.map((a) => (
                <li key={a}>{rich(a)}</li>
              ))}
            </ol>
            <PhotoPile />
          </article>
        ))}

        <article className="paper-card reveal" data-reveal="drop" style={{ '--tilt': '1.5deg' } as React.CSSProperties}>
          <span className="tape tape-c" aria-hidden="true" />
          <header className="card-head">
            <img src={ed.logo} alt="VNU logo" width="56" height="56" />
            <div>
              <h3 className="h-md">EDUCATION</h3>
              <p className="muted">
                {ed.years} · <span className="hand-red">GPA {ed.gpa}</span>
              </p>
            </div>
          </header>
          <p className="strong">{ed.degree}</p>
          <p className="muted">{ed.school}</p>
          <ul className="ticks">
            {ed.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="about-note">
            {profile.about.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

function Stub({ a, i, dark }: { a: Award; i: number; dark?: boolean }) {
  const open = useLightbox()
  const photos = a.photos ?? []
  const body = (
    <>
      <div className="stub-main">
        <h3>{a.title}</h3>
        <p className="stub-by">{a.by}</p>
        <p className="stub-text">{a.text}</p>
        {photos.length > 0 && (
          <span className="stub-photo" aria-hidden="true">
            <span className="stub-thumb">
              <img src={photos[0].thumb} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="stub-view">
              view{photos.length > 1 ? ` ${photos.length} photos` : ''} ↗
            </span>
          </span>
        )}
      </div>
      <div className="stub-side">
        <span>{a.date}</span>
      </div>
    </>
  )
  const cls = `stub reveal ${dark ? 'stub-dark' : ''}`
  const side = i % 2 ? 'slide-r' : 'slide-l'
  if (!photos.length) return <article className={cls} data-reveal={side}>{body}</article>
  return (
    <button className={`${cls} stub-btn`} data-reveal={side} onClick={() => open(photos)} aria-label={`${a.title}: view ${photos.length > 1 ? 'photos' : 'certificate'}`}>
      {body}
    </button>
  )
}

export function Awards() {
  return (
    <section className="sec" id="awards" aria-labelledby="aw-title">
      <TypeHeading id="aw-title" text="AWARDS" />
      <p className="hand-note">competition prizes ✸</p>
      <div className="stub-grid">
        {prizes.map((a, i) => (
          <Stub key={a.title} a={a} i={i} dark />
        ))}
      </div>
      <p className="hand-note">courses &amp; certificates ✦</p>
      <div className="stub-grid">
        {certificates.map((a, i) => (
          <Stub key={a.title} a={a} i={i} />
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="sec" id="skills" aria-labelledby="sk-title">
      <TypeHeading id="sk-title" text="SKILLS" />
      <div className="sk-tools">
        {tools.map((t) => (
          <div key={t.name} className="sk-tool reveal" data-reveal="pop">
            <ToolTile tool={t} big />
            <span>{t.name}</span>
          </div>
        ))}
      </div>
      <div className="sk-grid">
        <div>
          <p className="hand-note">hard skills ↓</p>
          <ul className="hard">
            {hardSkills.map((s) => (
              <li key={s} className="reveal" data-reveal="up">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="notes">
          {softSkills.map((s, i) => (
            <div key={s.group} className="sticky reveal" data-reveal="slap" style={{ '--tilt': `${[-3, 2, -1, 3][i]}deg` } as React.CSSProperties}>
              <b>{s.group}</b>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const contactClip = tornClip(42, { amp: 18 })

export function Contact() {
  const words = ["LET'S TALK", 'CONTACT', "LET'S BUILD"]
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
            <h2 id="ct-title" className="sr-only">Contact</h2>
            <p className="contact-lead">
              Open to <b>Business Analyst</b> and <b>Product</b> internships & roles — especially in EdTech.
            </p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <MailIcon /> {profile.email}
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
  return (
    <footer className="foot">
      <span>© {profile.year} {profile.name}</span>
      <span className="hand">made with ♣ + Claude Code</span>
      <a href="#top">back to top ↑</a>
    </footer>
  )
}
