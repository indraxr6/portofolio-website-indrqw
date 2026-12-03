import { useEffect, useRef, useState } from 'react'
import { SHOW_CERTIFICATIONS } from './data.js'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  ...(SHOW_CERTIFICATIONS ? [{ id: 'certifications', label: 'Certifications' }] : []),
  { id: 'contact', label: 'Contact' },
]

export default function SectionNav() {
  const [current, setCurrent] = useState('about')
  const listRef = useRef(null)

  // In the horizontal (mobile) layout, keep the current link scrolled into view.
  useEffect(() => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) return
    const link = list.querySelector('[aria-current]')
    if (!link) return
    const target = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' })
  }, [current])

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    let frame = 0

    // Current = the last section whose top has passed 35% of the viewport.
    // At the very bottom, the last section wins even if it's too short to get there.
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setCurrent(els[els.length - 1].id)
      const line = window.innerHeight * 0.35
      let id = els[0].id
      for (const el of els) if (el.getBoundingClientRect().top <= line) id = el.id
      setCurrent(id)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <nav className="section-nav" aria-label="Sections">
      <ul ref={listRef}>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={s.id === 'about' ? '#top' : `#${s.id}`} aria-current={current === s.id ? 'location' : undefined}>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
