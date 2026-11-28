import back from '../assets/back.webp'

// Two-column list used by Work and Projects: name on the left, detail on the right.
function List({ title, rows }) {
  return (
    <div className="work">
      <h2 id="win-title">{title}</h2>
      <ul className="jobs">
        {rows.map(([left, right]) => (
          <li key={left}>
            <span>{left}</span>
            <span>{right}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// What goes inside each pop-up window.
export default function WindowContent({ kind, t }) {
  if (kind === 'about') {
    return (
      <>
        <img className="about-me" src={back} alt={t.aboutAlt} />
        <div className="about-text">
          <h2 id="win-title">{t.aboutTitle}</h2>
          {t.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </>
    )
  }
  if (kind === 'work') return <List title={t.workTitle} rows={t.jobs} />
  if (kind === 'projects') return <List title={t.projectsTitle} rows={t.projects} />
  if (kind === 'skills') {
    return (
      <div className="work">
        <h2 id="win-title">{t.skillsTitle}</h2>
        <div className="skills">
          {t.skills.map(([group, items]) => (
            <section key={group}>
              <h3>[{group}]</h3>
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
