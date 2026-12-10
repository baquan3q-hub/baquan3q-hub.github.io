import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Photo } from '../data/gallery'
import { LightboxContext } from '../lib/lightbox'
import { useLang } from '../lib/i18n'
import { ui } from '../data/ui'

const pad = (n: number) => String(n).padStart(2, '0')

function Viewer({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const { t } = useLang()
  const L = ui.lightbox
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(start)
  const downX = useRef<number | null>(null)
  const n = photos.length
  const p = photos[i]
  const caption = p.caption ? t(p.caption) : ''
  const go = useCallback((d: number) => setI((k) => (k + d + n) % n), [n])

  useEffect(() => {
    ref.current?.showModal()
    const prev = document.body.style.overflow // may already be locked by the project panel
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Warm up the neighbours so arrowing through feels instant.
  useEffect(() => {
    if (n < 2) return
    for (const d of [-1, 1]) new Image().src = photos[(i + d + n) % n].src
  }, [i, n, photos])

  // Keep the active thumbnail in view.
  useEffect(() => {
    ref.current?.querySelector('.lb-thumbs [aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [i])

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label={t(L.label)}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        else if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      <button className="lb-close" onClick={() => ref.current?.close()} aria-label={t(L.close)}>
        ✕
      </button>

      <figure
        key={i}
        className="lb-frame"
        onPointerDown={(e) => (downX.current = e.clientX)}
        onPointerUp={(e) => {
          if (downX.current === null) return
          const dx = e.clientX - downX.current
          downX.current = null
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
        }}
      >
        <img src={p.src} width={p.w} height={p.h} alt={caption} draggable={false} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>

      {n > 1 && (
        <>
          <button className="lb-arrow lb-prev" onClick={() => go(-1)} aria-label={t(L.prev)}>
            ←
          </button>
          <button className="lb-arrow lb-next" onClick={() => go(1)} aria-label={t(L.next)}>
            →
          </button>
          <p className="lb-count" aria-hidden="true">
            {pad(i + 1)} / {pad(n)}
          </p>
          <div className="lb-thumbs">
            {photos.map((thumb, k) => (
              <button key={thumb.src} aria-current={k === i} aria-label={`${t(L.photo)} ${k + 1}`} onClick={() => setI(k)}>
                <img src={thumb.thumb} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </>
      )}

      <p className="sr-only" aria-live="polite">
        {t(L.photo)} {i + 1} {t(L.of)} {n}
        {caption ? `: ${caption}` : ''}
      </p>
    </dialog>
  )
}

export default function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ photos: Photo[]; start: number; id: number } | null>(null)
  const opener = useRef<HTMLElement | null>(null)

  const open = useCallback((photos: Photo[], start = 0) => {
    if (!photos.length) return
    opener.current = document.activeElement as HTMLElement | null
    setState((s) => ({ photos, start, id: (s?.id ?? 0) + 1 }))
  }, [])

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {state && (
        <Viewer
          key={state.id}
          photos={state.photos}
          start={state.start}
          onClose={() => {
            setState(null)
            opener.current?.focus() // back to the thumbnail / stub that opened it
          }}
        />
      )}
    </LightboxContext.Provider>
  )
}
