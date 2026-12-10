import { Fragment, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/projects'
import { tools } from '../data/skills'
import { projectPhotos } from '../data/gallery'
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

/** Tag in the current language (Vietnamese names come from ui.ts → tagNames). */
function useTag() {
  const { lang } = useLang()
  return (tag: string) => (lang === 'vi' ? (tagNames[tag] ?? tag) : tag)
}

function Polaroid({ p, n, onOpen }: { p: Project; n: number; onOpen: (el: HTMLButtonElement) => void }) {
  const { t } = useLang()
  const tag = useTag()
  const cover = projectPhotos[p.short]?.[0]
  const year = p.end ? p.end.slice(0, 4) : t(ui.work.now)
  return (
    <button
      className="polaroid reveal"
      data-reveal="drop"
      style={{ '--tilt': `${tilts[n % tilts.length]}deg` } as React.CSSProperties}
      onClick={(e) => onOpen(e.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${p.short}: ${t(ui.work.open)}`}
    >
      <span className="tape" aria-hidden="true" />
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
        {p.short} · {year}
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
  const openLightbox = useLightbox()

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
          <span>{formatRange(p.start, p.end, lang)}</span>
          <span className="panel-ctx">{t(contexts[p.context])}</span>
          <span>{x.role}</span>
        </p>

        {photos.length > 0 && (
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
        )}

        <h4 className="hand-label">{t(ui.work.problem)}</h4>
        <p>{x.goal}</p>

        <h4 className="hand-label">{t(ui.work.thinking)}</h4>
        <ul className="ticks">
          {x.thinking.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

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

        <h4 className="hand-label">{t(ui.work.outcome)}</h4>
        <ul className="ticks ticks-red">
          {x.outcome.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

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
          {p.link && (
            <a className="btn-ink" href={p.link} target="_blank" rel="noreferrer">
              {x.linkLabel} ↗
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default function Work() {
  const [open, setOpen] = useState<number | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const { t } = useLang()
  const heading = t(ui.heading.work)
  return (
    <section className="sec work" id="work" aria-labelledby="work-title">
      <TypeHeading key={heading} id="work-title" text={heading} />
      <p className="hand-note center">{t(ui.work.note)}</p>
      <div className="pol-grid">
        {projects.map((p, n) => (
          <Polaroid
            key={p.short}
            p={p}
            n={n}
            onOpen={(el) => {
              opener.current = el
              setOpen(n)
            }}
          />
        ))}
      </div>
      {open !== null && (
        <ProjectPanel
          p={projects[open]}
          n={open}
          onClose={() => {
            setOpen(null)
            opener.current?.focus() // give focus back to the photo that opened it
          }}
        />
      )}
    </section>
  )
}
