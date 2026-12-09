import { useEffect, useState } from 'react'
import PosterHeader from './components/PosterHeader'
import HelloBlock from './components/HelloBlock'
import MarqueeBand from './components/MarqueeBand'
import Work from './components/Work'
import LightboxProvider from './components/Lightbox'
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

  // Fade/settle elements as they scroll into view.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <LightboxProvider>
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
