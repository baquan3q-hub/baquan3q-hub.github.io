import { useEffect, useState } from 'react'
import PosterHeader from './components/PosterHeader'
import HelloBlock from './components/HelloBlock'
import MarqueeBand from './components/MarqueeBand'
import Work from './components/Work'
import LightboxProvider from './components/Lightbox'
import ScrollProgress from './components/ScrollProgress'
import { Awards, Contact, Experience, Footer, Skills } from './components/Story'

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

export default function App() {
  const [atTop, setAtTop] = useState(true)

  // Show the floating nav only after the poster header has scrolled away.
  useEffect(() => {
    const top = document.getElementById('top')
    if (!top || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setAtTop(e.isIntersecting))
    io.observe(top)
    return () => io.disconnect()
  }, [])

  // Reveal elements as they scroll into view. Things that arrive together get a
  // stagger index (--d, in reading order); .settled marks the end of the entrance
  // so hover effects go back to a quick response.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible', 'settled'))
      return
    }
    const timers: number[] = []
    const io = new IntersectionObserver(
      (entries) => {
        const arrived = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect()
            const rb = b.getBoundingClientRect()
            return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left
          })
        arrived.forEach((el, k) => {
          const d = Math.min(k, 10)
          el.style.setProperty('--d', String(d))
          el.classList.add('visible')
          io.unobserve(el)
          timers.push(window.setTimeout(() => el.classList.add('settled'), 1300 + d * 90))
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <LightboxProvider>
      <ScrollProgress />
      <a href="#work" className="skip-link">Skip to projects</a>
      <nav className={`mini-nav ${atTop ? 'is-hidden' : ''}`} aria-label="Sections">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
      <main className="page">
        <div className="poster">
          <PosterHeader />
          <HelloBlock />
        </div>
        <MarqueeBand />
        <Work />
        <Experience />
        <Awards />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
