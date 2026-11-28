const KINDS = ['about', 'work', 'skills', 'projects']

// The four black bracket buttons. Their positions on the page are set in styles.css (#t-about etc.).
export default function NavTabs({ t, openWindow, onOpen }) {
  return (
    <nav className="tabs" aria-label={t.nav}>
      {KINDS.map((kind) => (
        <button
          key={kind}
          type="button"
          className="tab"
          id={`t-${kind}`}
          aria-controls="win"
          aria-expanded={openWindow === kind}
          onClick={(e) => onOpen(kind, e.currentTarget)}
        >
          {t.tabs[kind]}
        </button>
      ))}
    </nav>
  )
}
