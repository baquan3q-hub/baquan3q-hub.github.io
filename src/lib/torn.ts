// Builds a CSS clip-path polygon with ragged, hand-torn top/bottom edges.

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function tornClip(seed: number, opts: { top?: boolean; bottom?: boolean; amp?: number; steps?: number } = {}) {
  const { top = true, bottom = true, amp = 14, steps = 140 } = opts
  const r = rng(seed)
  // Torn paper: a wandering edge (random walk) with tiny fibres and the odd deeper bite.
  const edge = () => {
    const ys: number[] = []
    let y = amp * 0.5
    for (let i = 0; i <= steps; i++) {
      y += (r() - 0.5) * amp * 0.45
      y = Math.min(amp, Math.max(0, y))
      const fibre = r() * amp * 0.18
      const bite = r() < 0.04 ? amp * 0.5 : 0
      ys.push(Math.min(amp * 1.4, y + fibre + bite))
    }
    return ys
  }
  const t = edge()
  const b = edge()
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const x = ((i / steps) * 100).toFixed(2)
    pts.push(top ? `${x}% ${t[i].toFixed(1)}px` : `${x}% 0px`)
  }
  for (let i = steps; i >= 0; i--) {
    const x = ((i / steps) * 100).toFixed(2)
    pts.push(bottom ? `${x}% calc(100% - ${b[i].toFixed(1)}px)` : `${x}% 100%`)
  }
  return `polygon(${pts.join(',')})`
}
