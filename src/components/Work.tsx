import { Fragment, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/projects'
import { tools } from '../data/skills'
import { projectPhotos } from '../data/gallery'
import { useLightbox } from '../lib/lightbox'
import ToolTile from './ToolTile'
import TypeHeading from './TypeHeading'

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

function Polaroid({ p, n, onOpen }: { p: Project; n: number; onOpen: (el: HTMLButtonElement) => void }) {
  const cover = projectPhotos[p.short]?.[0]
  return (
    <button
      className="polaroid reveal"
      data-reveal="drop"
      style={{ '--tilt': `${tilts[n % tilts.length]}deg` } as React.CSSProperties}
      onClick={(e) => onOpen(e.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${p.short}: open case study`}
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
            <span className="pol-tags">{p.tags.slice(0, 3).join(' · ')}</span>
          </>
        )}
      </span>
      <span className="pol-cap">
        {p.short} · {p.date.split(' ').pop()}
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
  const projectTools = tools.filter((t) => p.tools.includes(t.name))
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
        <button className="panel-close" onClick={() => ref.current?.close()} aria-label="Close">
          ✕
        </button>
        <p className="panel-num" style={{ background: p.cover.bg, color: p.cover.ink }}>
          {String(n + 1).padStart(2, '0')}
        </p>
        <h3 id="panel-title" className="panel-title">{p.title}</h3>
        <p className="panel-sub">{p.subtitle}</p>
        <p className="panel-meta">
          <span>{p.date}</span>
          <span>{p.role}</span>
        </p>

        {photos.length > 0 && (
          <div className="ph-strip" role="group" aria-label="Project photos">
            {photos.map((ph, k) => (
              <button
                key={ph.src}
                style={{ '--r': `${[-2, 1.5, -1, 2.5][k % 4]}deg` } as React.CSSProperties}
                onClick={() => openLightbox(photos, k)}
                aria-label={`View photo ${k + 1} of ${photos.length}${ph.caption ? `: ${ph.caption}` : ''}`}
              >
                <span className="tape" aria-hidden="true" />
                <img src={ph.thumb} alt="" width={ph.w} height={ph.h} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}

        <h4 className="hand-label">the problem ↓</h4>
        <p>{p.goal}</p>

        <h4 className="hand-label">what I did ↓</h4>
        <ul className="ticks">
          {p.did.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <h4 className="hand-label">outcome ↓</h4>
        <ul className="ticks ticks-red">
          {p.outcome.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className="panel-foot">
          <div className="tiles">
            {projectTools.map((t) => (
              <ToolTile key={t.name} tool={t} />
            ))}
          </div>
          <ul className="chips">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.link && (
            <a className="btn-ink" href={p.link} target="_blank" rel="noreferrer">
              {p.linkLabel} ↗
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
  return (
    <section className="sec work" id="work" aria-labelledby="work-title">
      <TypeHeading id="work-title" text="THE WORK" />
      <p className="hand-note center">click a photo to open the case study ↓</p>
      <div className="pol-grid">
        {projects.map((p, n) => (
          <Polaroid
            key={p.title}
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
