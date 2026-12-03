import { useMemo, useState } from 'react'
import photo from './assets/indra.jpg'
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  socials,
} from './data.js'
import Halftone from './Halftone.jsx'
import { SHOW_CERTIFICATIONS } from './data.js'
import Icon from './icons.jsx'
import SectionNav from './SectionNav.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import './App.css'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseMonth(value) {
  if (!value) return new Date()
  const [y, m] = value.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

function formatMonth(value) {
  const d = parseMonth(value)
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

function formatRange(start, end) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'present'}`
}

function formatDuration(start, end) {
  const a = parseMonth(start)
  const b = parseMonth(end)
  const months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(' ')
}

const projectTitle = Object.fromEntries(projects.map((p) => [p.id, p.title]))

const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

function Stack({ skills, active }) {
  if (!skills.length) return null
  return (
    <ul className="stack" aria-label="Tools used">
      {skills.map((s) => (
        <li key={s} className={s === active ? 'is-hit' : undefined}>
          {s}
        </li>
      ))}
    </ul>
  )
}

function matchState(item, active) {
  if (!active) return ''
  return item.skills.includes(active) ? 'is-match' : 'is-dim'
}

function Steps({ items, active, showDuration = true }) {
  return (
    <ol className="steps">
      {items.map((item) => (
        <li key={item.id} className={`step ${!item.end ? 'is-current' : ''} ${matchState(item, active)}`}>
          <div className="step-head">
            <h3>{item.org}</h3>
            <p className="dates">
              <span>{formatRange(item.start, item.end)}</span>
              {showDuration && <span className="duration">{formatDuration(item.start, item.end)}</span>}
            </p>
          </div>
          <p className="step-role">{item.role}</p>
          {item.points.length > 0 && (
            <ul className="points">
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {item.projects?.length > 0 && (
            <p className="step-projects">
              Client projects:{' '}
              {item.projects.map((id, i) => (
                <span key={id}>
                  {i > 0 && ', '}
                  <a href={`#${id}`}>{projectTitle[id]}</a>
                </span>
              ))}
            </p>
          )}
          <Stack skills={item.skills} active={active} />
        </li>
      ))}
    </ol>
  )
}

export default function App() {
  const [active, setActive] = useState(null)

  const usage = useMemo(() => {
    const counts = {}
    for (const item of [...experience, ...education, ...projects]) {
      for (const s of item.skills) counts[s] = (counts[s] || 0) + 1
    }
    return counts
  }, [])

  const toggle = (skill) => setActive((cur) => (cur === skill ? null : skill))

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Halftone edge="top" />
      <Halftone edge="bottom" />

      <header className="site-header" id="top">
        <img className="avatar" src={photo} alt="Portrait of Indra Wibowo" width="64" height="64" />
        <div className="identity">
          <h1>{profile.name}</h1>
          <p className="muted">
            {profile.role} in {profile.location}
          </p>
        </div>
        <ThemeToggle />
      </header>

      <SectionNav />

      <main id="main">
        <section id="about" className="intro" aria-label="About">
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="links">
            {socials.map((s) => (
              <li key={s.label}>
                <a className="icon-link" href={s.href} {...external(s.href)}>
                  <Icon name={s.label} size={16} />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <p className="muted section-lede">
            Pick a skill to see where I’ve used it in my experience and projects. Dashed ones I’ve
            used outside the work listed here.
          </p>
          <div className="skill-groups">
            {skillGroups.map((g) => (
              <div key={g.name} className="skill-group">
                <h3>{g.name}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li key={s}>
                      {usage[s] ? (
                        <button
                          type="button"
                          className="chip"
                          aria-pressed={active === s}
                          onClick={() => toggle(s)}
                        >
                          <Icon name={s} className="chip-icon" />
                          {s}
                          <span className="chip-count" aria-label={`, used in ${usage[s]} places`}>
                            {usage[s]}
                          </span>
                        </button>
                      ) : (
                        <span className="chip chip-plain">
                          <Icon name={s} className="chip-icon" />
                          {s}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="filter-status" aria-live="polite">
            {active && (
              <>
                <span>
                  Showing where I used <strong>{active}</strong>.
                </span>
                <button type="button" className="text-button" onClick={() => setActive(null)}>
                  Clear
                </button>
              </>
            )}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <Steps items={experience} active={active} />
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id} id={p.id} className={`project ${matchState(p, active)}`}>
                <div className="step-head">
                  <h3>{p.title}</h3>
                  <p className="dates">
                    <span>{formatRange(p.start, p.end)}</span>
                  </p>
                </div>
                <p className="step-role">{p.context}</p>
                <p>{p.summary}</p>
                <ul className="points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Stack skills={p.skills} active={active} />
                {p.links.length > 0 ? (
                  <ul className="links links-small">
                    {p.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} {...external(l.href)}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="note">{p.note}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <Steps items={education} active={active} showDuration={false} />
        </section>

        {SHOW_CERTIFICATIONS && (
          <section id="certifications" aria-labelledby="certs-title">
            <h2 id="certs-title">Certifications</h2>
            <ul className="plain-list">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer id="contact" className="site-footer" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <p>Email is the fastest way to reach me.</p>
        <ul className="contact">
          {socials.map((s) => (
            <li key={s.label}>
              <a className="icon-link" href={s.href} {...external(s.href)}>
                <Icon name={s.label} size={18} />
                <span className="contact-label">{s.label}</span>
                <span className="contact-text">{s.text}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="footer-bottom">
          <p className="muted small">© {new Date().getFullYear()} {profile.name}</p>
          <a className="icon-link to-top" href="#top">
            <Icon name="ArrowUp" size={16} />
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}
