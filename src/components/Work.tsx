import { Fragment, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/projects'
import { learningProjects } from '../data/learningProjects'
import { tools } from '../data/skills'
import { projectPhotos, type Photo } from '../data/gallery'
import { useLightbox } from '../lib/lightbox'
import ToolTile from './ToolTile'
import TypeHeading from './TypeHeading'
import { contexts, tagNames, ui } from '../data/ui'
import { formatRange, useLang } from '../lib/i18n'

const tilts = [-4, 3, -2, 5, -5, 2, -3, 4]

// "WorkFlowEnglish" -> Work<wbr>Flow<wbr>English, so long names only wrap between words.
function softBreaks(name: string) {
  return name.split(/(?<=[a-z])(?=[A-Z])/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ))
}

/** Row of taped thumbnails; a click opens the lightbox on that photo. */
function PhotoStrip({ photos }: { photos: Photo[] }) {
  const { t } = useLang()
  const openLightbox = useLightbox()
  if (photos.length === 0) return null
  return (
    <div className="ph-strip" role="group" aria-label={t(ui.work.photos)}>
      {photos.map((ph, k) => {
        const cap = ph.caption ? t(ph.caption) : ''
        return (
          <button
            key={ph.src}
            style={{ '--r': `${[-2, 1.5, -1, 2.5][k % 4]}deg` } as React.CSSProperties}
            onClick={() => openLightbox(photos, k)}
            aria-label={`${t(ui.lightbox.photo)} ${k + 1} ${t(ui.lightbox.of)} ${photos.length}${cap ? `: ${cap}` : ''}`}
          >
            <span className="tape" aria-hidden="true" />
            <img src={ph.thumb} alt="" width={ph.w} height={ph.h} loading="lazy" decoding="async" />
          </button>
        )
      })}
    </div>
  )
}

/** Tag in the current language (Vietnamese names come from ui.ts → tagNames). */
function useTag() {
  const { lang } = useLang()
  return (tag: string) => (lang === 'vi' ? (tagNames[tag] ?? tag) : tag)
}

function Polaroid({
  p,
  n,
  hidden,
  onOpen,
}: {
  p: Project
  n: number
  hidden?: boolean
  onOpen: (el: HTMLButtonElement) => void
}) {
  const { t } = useLang()
  const tag = useTag()
  const cover = projectPhotos[p.short]?.[0]
  const wip = p.status === 'wip'
  return (
    <button
      className="polaroid reveal"
      data-reveal="drop"
      hidden={hidden}
      style={{ '--tilt': `${tilts[n % tilts.length]}deg` } as React.CSSProperties}
      onClick={(e) => onOpen(e.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${p.short}${wip ? ` (${t(ui.work.wip)})` : ''}: ${t(ui.work.open)}`}
    >
      <span className="tape" aria-hidden="true" />
      {wip && (
        <span className="pol-stamp" aria-hidden="true">
          {t(ui.work.wip)}
        </span>
      )}
      <span
        className={`pol-img ${cover ? 'has-photo' : ''}`}
        style={cover ? undefined : { background: p.cover.bg, color: p.cover.ink }}
      >
        {cover ? (
          <img src={cover.thumb} alt="" width={cover.w} height={cover.h} loading="lazy" decoding="async" />
        ) : (
          <>
            <span className="pol-num">{String(n + 1).padStart(2, '0')}</span>
            <span className="pol-name">{softBreaks(p.short)}</span>
            <span className="pol-tags">{p.tags.slice(0, 3).map(tag).join(' · ')}</span>
          </>
        )}
      </span>
      <span className="pol-cap">
        {p.short}
        <span className="pol-ctx">{t(contexts[p.context])}</span>
      </span>
    </button>
  )
}

function ProjectPanel({ p, n, onClose }: { p: Project; n: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])
  const { t, lang } = useLang()
  const tag = useTag()
  const x = p.text[lang]
  const projectTools = tools.filter((tool) => p.tools.includes(tool.name))
  const photos = projectPhotos[p.short] ?? []

  return (
    <dialog
      ref={ref}
      className="panel"
      aria-labelledby="panel-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      <div className="panel-inner">
        <button className="panel-close" onClick={() => ref.current?.close()} aria-label={t(ui.work.close)}>
          ✕
        </button>
        <p className="panel-num" style={{ background: p.cover.bg, color: p.cover.ink }}>
          {String(n + 1).padStart(2, '0')}
        </p>
        <h3 id="panel-title" className="panel-title">{x.title}</h3>
        <p className="panel-sub">{x.subtitle}</p>
        <p className="panel-meta">
          {p.start && <span>{formatRange(p.start, p.end, lang)}</span>}
          <span className="panel-ctx">{t(contexts[p.context])}</span>
          <span>{x.role}</span>
        </p>

        <PhotoStrip photos={photos} />

        <h4 className="hand-label">{t(ui.work.problem)}</h4>
        <p>{x.goal}</p>

        {x.thinking.length > 0 && (
          <>
            <h4 className="hand-label">{t(p.status === 'wip' ? ui.work.doing : ui.work.thinking)}</h4>
            <ul className="ticks">
              {x.thinking.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        )}

        {x.ai.length > 0 && (
          <>
            <h4 className="hand-label">{t(ui.work.ai)}</h4>
            <ul className="ticks">
              {x.ai.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        )}

        {p.parts && (
          <>
            <h4 className="hand-label">{t(ui.work.parts)}</h4>
            <ol className="parts">
              {p.parts.map((part, k) => {
                const px = part.text[lang]
                const links = [
                  { href: part.links.web, label: ui.work.partWeb },
                  { href: part.links.git, label: ui.work.partGit },
                  { href: part.links.video, label: ui.work.partVideo },
                ].filter((l) => l.href)
                return (
                  <li key={part.name} className="part">
                    <p className="part-head">
                      <span className="part-num" style={{ background: p.cover.bg, color: p.cover.ink }}>
                        {k + 1}
                      </span>
                      <span className="part-name">{part.name}</span>
                      <span className="part-date">{formatRange(part.start, part.end, lang)}</span>
                    </p>
                    <p className="part-sub">{px.subtitle}</p>
                    <ul className="ticks">
                      {px.points.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <PhotoStrip photos={projectPhotos[part.photos] ?? []} />
                    {links.length > 0 && (
                      <div className="part-links">
                        {links.map((l) => (
                          <a key={l.href} className="btn-ink" href={l.href} target="_blank" rel="noreferrer">
                            {t(l.label)} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </>
        )}

        {x.outcome.length > 0 && (
          <>
            <h4 className="hand-label">{t(ui.work.outcome)}</h4>
            <ul className="ticks ticks-red">
              {x.outcome.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        )}

        <div className="panel-foot">
          <div className="tiles">
            {projectTools.map((tool) => (
              <ToolTile key={tool.name} tool={tool} />
            ))}
          </div>
          <ul className="chips">
            {p.tags.map((g) => (
              <li key={g}>{tag(g)}</li>
            ))}
          </ul>
          {p.link && !p.parts && (
            <a className="btn-ink" href={p.link} target="_blank" rel="noreferrer">
              {x.linkLabel} ↗
            </a>
          )}
          {p.extraLinks?.map((l) => (
            <a key={l.href} className="btn-ink" href={l.href} target="_blank" rel="noreferrer">
              {t(l.label)} ↗
            </a>
          ))}
        </div>
      </div>
    </dialog>
  )
}

// The two tabs under THE WORK. The first one is open on load.
const tracks = [
  { id: 'product', label: ui.work.tabProduct, note: ui.work.note, list: projects },
  { id: 'learning', label: ui.work.tabLearning, note: ui.work.learningNote, list: learningProjects },
]

/** Polaroids shown per tab before the "More" button. */
const LIMIT = 8

export default function Work() {
  const [tab, setTab] = useState(0)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [open, setOpen] = useState<{ list: Project[]; n: number } | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const { t } = useLang()
  const heading = t(ui.heading.work)

  const pick = (k: number) => {
    setTab(k)
    document.getElementById(`tab-${tracks[k].id}`)?.focus()
  }
  // Left / right arrows move between tabs (standard tablist keys).
  const onTabKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    pick((tab + step + tracks.length) % tracks.length)
  }

  return (
    <section className="sec work" id="work" aria-labelledby="work-title">
      <TypeHeading key={heading} id="work-title" text={heading} />
      <div className="work-tabs" role="tablist" aria-label={t(ui.work.tabs)} onKeyDown={onTabKey}>
        {tracks.map((tr, k) => (
          <button
            key={tr.id}
            id={`tab-${tr.id}`}
            className="work-tab"
            role="tab"
            aria-selected={tab === k}
            aria-controls={`panel-${tr.id}`}
            tabIndex={tab === k ? 0 : -1}
            onClick={() => setTab(k)}
          >
            {t(tr.label)}
          </button>
        ))}
      </div>
      {/* Both panels stay mounted; the hidden one is picked up by the reveal
          observer in App.tsx the first time it is shown. */}
      {tracks.map((tr, k) => {
        const more = tr.list.length - LIMIT
        const showAll = expanded[tr.id] || more <= 0
        return (
          <div
            key={tr.id}
            id={`panel-${tr.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tr.id}`}
            hidden={tab !== k}
          >
            <p className="hand-note center">{t(tr.note)}</p>
            <div className="pol-grid">
              {tr.list.map((p, n) => (
                <Polaroid
                  key={p.short}
                  p={p}
                  n={n}
                  hidden={!showAll && n >= LIMIT}
                  onOpen={(el) => {
                    opener.current = el
                    setOpen({ list: tr.list, n })
                  }}
                />
              ))}
            </div>
            {!showAll && (
              <button
                className="btn-ink more-btn"
                onClick={() => {
                  setExpanded((s) => ({ ...s, [tr.id]: true }))
                  // move focus to the first card that just appeared
                  requestAnimationFrame(() =>
                    document.querySelectorAll<HTMLElement>(`#panel-${tr.id} .polaroid`)[LIMIT]?.focus(),
                  )
                }}
              >
                {t(ui.work.more)} ({more}) ↓
              </button>
            )}
          </div>
        )
      })}
      {open !== null && (
        <ProjectPanel
          p={open.list[open.n]}
          n={open.n}
          onClose={() => {
            setOpen(null)
            opener.current?.focus() // give focus back to the photo that opened it
          }}
        />
      )}
    </section>
  )
}
