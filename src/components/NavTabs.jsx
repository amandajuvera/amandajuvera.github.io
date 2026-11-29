import { AGENT_ENABLED } from '../agent.js'

const KINDS = ['about', 'work', 'skills', 'projects', ...(AGENT_ENABLED ? ['ask'] : [])]

// The black bracket buttons. Their positions on the page are set in styles.css (#t-about etc.).
export default function NavTabs({ t, openWindow, askOpen, onOpen }) {
  return (
    <nav className="tabs" aria-label={t.nav}>
      {KINDS.map((kind) => (
        <button
          key={kind}
          type="button"
          className="tab"
          id={`t-${kind}`}
          aria-controls={kind === 'ask' ? 'ask-win' : 'win'}
          aria-expanded={kind === 'ask' ? askOpen : openWindow === kind}
          onClick={(e) => onOpen(kind, e.currentTarget)}
        >
          {t.tabs[kind]}
        </button>
      ))}
    </nav>
  )
}
