import { useEffect, useState } from 'react'

// Stop-motion "poses" made from one photo, shown inside a Figma-like selection box.
// Every pose keeps the whole person inside the frame (no zoom-in crops).
const poses = [
  'none',
  'scaleX(-1)',
  'rotate(-3deg) scale(0.95)',
  'scaleX(-1) rotate(3deg) scale(0.95)',
  'translateX(-4%) scale(0.92)',
  'scaleX(-1) translateX(-4%) scale(0.92)',
  'rotate(2deg) scale(0.97)',
]

export default function SelectionFrame({ src, alt }: { src: string; alt: string }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % (poses.length + 1)), 850)
    return () => clearInterval(t)
  }, [])

  const flash = i === poses.length // one white "flash" frame per loop
  return (
    <figure className="sel">
      <div className="sel-box">
        <img src={src} alt={alt} style={{ transform: flash ? 'none' : poses[i] }} />
        {flash && <span className="sel-flash" />}
      </div>
      {['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'].map((p) => (
        <i key={p} className={`h h-${p}`} aria-hidden="true" />
      ))}
      <figcaption className="sel-tag">quan.png</figcaption>
    </figure>
  )
}
