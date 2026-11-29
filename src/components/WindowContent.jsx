import { useState } from 'react'
import me from '../assets/me.webp' // smiling photo in the About window

// Two-column list used by Work and Projects: name on the left, detail on the right.
// Rows that have a description expand when clicked (or with Enter/Space) to show it.
function List({ title, rows, hint }) {
  const [openRows, setOpenRows] = useState(() => new Set())
  const toggle = (key) =>
    setOpenRows((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })

  return (
    <div className="work">
      <h2 id="win-title" className="sr-only">{title}</h2>
      {hint && <p className="list-hint">{hint}</p>}
      <ul className="jobs">
        {rows.map(([left, right, description], i) => {
          if (!description) {
            return (
              <li key={left}>
                <div className="row">
                  <span>{left}</span>
                  <span>{right}</span>
                </div>
              </li>
            )
          }
          const isOpen = openRows.has(left)
          const detailId = `row-detail-${i}`
          return (
            <li key={left} className={isOpen ? 'open' : undefined}>
              <button type="button" className="row" aria-expanded={isOpen} aria-controls={detailId} onClick={() => toggle(left)}>
                <span>
                  <span className="marker" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  {left}
                </span>
                <span>{right}</span>
              </button>
              {isOpen && (
                <p id={detailId} className="row-detail">
                  {description}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// What goes inside each pop-up window.
export default function WindowContent({ kind, t }) {
  if (kind === 'about') {
    return (
      <>
        <img className="about-me" src={me} alt={t.smilingAlt} />
        <div className="about-text">
          <h2 id="win-title" className="sr-only">{t.aboutTitle}</h2>
          {t.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </>
    )
  }
  if (kind === 'work') return <List key="work" title={t.workTitle} rows={t.jobs} hint={t.moreHint} />
  if (kind === 'projects') return <List key="projects" title={t.projectsTitle} rows={t.projects} hint={t.moreHint} />
  if (kind === 'skills') {
    return (
      <div className="work">
        <h2 id="win-title" className="sr-only">{t.skillsTitle}</h2>
        <div className="skills">
          {t.skills.map(([group, items]) => (
            <section key={group}>
              <h3>{group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    )
  }
  return null
}
