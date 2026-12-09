import { useEffect, useRef, useState } from 'react'

const noAnim = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)

// Big heading that types itself when it scrolls into view (like "THE STU…" in the reference).
export default function TypeHeading({ id, text }: { id: string; text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [n, setN] = useState(() => (noAnim() ? text.length : 0))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (noAnim()) return
    let timer: number | undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        let i = 0
        timer = window.setInterval(() => {
          i += 1
          setN(i)
          if (i >= text.length) window.clearInterval(timer)
        }, 110)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [text])

  return (
    <h2 id={id} ref={ref} className="type-h" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className="caret" aria-hidden="true" />
    </h2>
  )
}
