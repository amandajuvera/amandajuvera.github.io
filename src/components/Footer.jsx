import { LINKS } from '../content.js'
import { GITHUB_PATH, LINKEDIN_PATH } from '../icons.js'

// Bottom edge: language switch on the left, social icons on the right.
export default function Footer({ t, lang, onToggleLang }) {
  return (
    <footer className="foot">
      <button
        type="button"
        className="tab lang"
        onClick={onToggleLang}
        aria-label={t.langLabel}
        lang={lang === 'en' ? 'es' : 'en'}
      >
        {t.lang}
      </button>
      <p className="status">{t.status}</p>

      <div className="icons">
        <a className="resume" href="./resume.pdf" target="_blank" rel="noopener" aria-label={t.resumeLabel}>
          {t.resume}
        </a>
        <a href={`mailto:${LINKS.email}`} aria-label={`Email ${LINKS.email}`} title={LINKS.email}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="2.5" y="5" width="19" height="14" />
            <path d="M2.5 5.5 12 13l9.5-7.5" />
          </svg>
        </a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={LINKEDIN_PATH} />
          </svg>
        </a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={GITHUB_PATH} />
          </svg>
        </a>
      </div>
    </footer>
  )
}
