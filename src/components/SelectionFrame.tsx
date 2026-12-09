import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

// The portrait sits still inside a Figma-like selection box.
// Visitors can move the frame around the HELLO block and resize it from the corners.
// Nothing is saved: a reload (or a width change) puts it back.
type Pose = { x: number; y: number; s: number }
type Geo = { cx: number; cy: number; w: number; h: number; sec: DOMRect }
const HOME: Pose = { x: 0, y: 0, s: 1 }
const MIN = 0.7
const MAX = 1.8
const TAG = 20 // room for the "quan.png" tag above the frame
const STEP = 12
const HINT = 'Portrait: drag to move, drag a corner to resize, double-click to reset'
const CORNERS = ['tl', 'tr', 'bl', 'br']
const keyMoves: Record<string, [number, number, number]> = {
  ArrowLeft: [-STEP, 0, 0],
  ArrowRight: [STEP, 0, 0],
  ArrowUp: [0, -STEP, 0],
  ArrowDown: [0, STEP, 0],
  '+': [0, 0, 0.1],
  '=': [0, 0, 0.1],
  '-': [0, 0, -0.1],
}

const between = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi))

/** Keep the (scaled) frame and its tag inside the HELLO block. */
function fit(p: Pose, g: Geo): Pose {
  const s = between(p.s, MIN, Math.min(MAX, g.sec.width / g.w, (g.sec.height - TAG) / g.h))
  const hw = (g.w * s) / 2
  const hh = (g.h * s) / 2
  return {
    s,
    x: between(p.x, g.sec.left + hw - g.cx, g.sec.right - hw - g.cx),
    y: between(p.y, g.sec.top + TAG + hh - g.cy, g.sec.bottom - hh - g.cy),
  }
}

export default function SelectionFrame({ src, alt }: { src: string; alt: string }) {
  const [pose, setPoseState] = useState<Pose>(HOME)
  const poseRef = useRef<Pose>(HOME) // latest pose, for handlers that fire faster than renders
  const setPose = (p: Pose) => {
    poseRef.current = p
    setPoseState(p)
  }
  const [active, setActive] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const drag = useRef<{ resize: boolean; px: number; py: number; start: Pose; g: Geo; d0: number } | null>(null)

  useEffect(() => {
    let w = innerWidth
    const onResize = () => {
      if (innerWidth === w) return // mobile address bar only changes the height
      w = innerWidth
      poseRef.current = HOME
      setPoseState(HOME)
    }
    addEventListener('resize', onResize)
    return () => removeEventListener('resize', onResize)
  }, [])

  // Untransformed frame centre/size, worked back from the current rect.
  const geometry = (): Geo | null => {
    const el = ref.current
    const sec = el?.closest('.hello')?.getBoundingClientRect()
    if (!el || !sec) return null
    const r = el.getBoundingClientRect()
    const p = poseRef.current
    return { cx: r.left + r.width / 2 - p.x, cy: r.top + r.height / 2 - p.y, w: r.width / p.s, h: r.height / p.s, sec }
  }

  const begin = (resize: boolean) => (e: PointerEvent) => {
    if (e.button !== 0) return
    const g = geometry()
    if (!g) return
    e.preventDefault()
    e.stopPropagation()
    ref.current?.setPointerCapture(e.pointerId)
    const start = poseRef.current
    const d0 = Math.hypot(e.clientX - (g.cx + start.x), e.clientY - (g.cy + start.y)) || 1
    drag.current = { resize, px: e.clientX, py: e.clientY, start, g, d0 }
    setActive(true)
  }

  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d) return
    if (d.resize) {
      const k = Math.hypot(e.clientX - (d.g.cx + d.start.x), e.clientY - (d.g.cy + d.start.y)) / d.d0
      setPose(fit({ ...d.start, s: d.start.s * k }, d.g))
    } else {
      setPose(fit({ ...d.start, x: d.start.x + e.clientX - d.px, y: d.start.y + e.clientY - d.py }, d.g))
    }
  }

  const end = () => {
    drag.current = null
    setActive(false)
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === '0') {
      e.preventDefault()
      setPose(HOME)
      return
    }
    const m = keyMoves[e.key]
    const g = m && geometry()
    if (!m || !g) return
    e.preventDefault()
    const p = poseRef.current
    setPose(fit({ x: p.x + m[0], y: p.y + m[1], s: p.s + m[2] }, g))
  }

  const moved = pose.x !== 0 || pose.y !== 0 || pose.s !== 1
  return (
    <figure
      ref={ref}
      className={`sel${active ? ' is-active' : ''}${moved ? ' is-moved' : ''}`}
      style={{ translate: `${pose.x}px ${pose.y}px`, scale: String(pose.s) }}
      role="group"
      tabIndex={0}
      aria-label={HINT}
      title={HINT}
      onPointerDown={begin(false)}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onDoubleClick={() => setPose(HOME)}
      onKeyDown={onKey}
    >
      <div className="sel-box">
        <img src={src} alt={alt} draggable={false} />
      </div>
      {['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'].map((p) =>
        CORNERS.includes(p) ? (
          <i key={p} className={`h h-${p} h-grab`} aria-hidden="true" onPointerDown={begin(true)} />
        ) : (
          <i key={p} className={`h h-${p}`} aria-hidden="true" />
        ),
      )}
      <figcaption className="sel-tag">quan.png</figcaption>
    </figure>
  )
}
