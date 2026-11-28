import { useEffect, useRef, useState } from 'react'
import { TEXT } from './content.js'
import { BOW, FLOWER } from './art.js'
import Name from './components/Name.jsx'
import BinaryArt from './components/BinaryArt.jsx'
import NavTabs from './components/NavTabs.jsx'
import Window from './components/Window.jsx'
import WindowContent from './components/WindowContent.jsx'
import Footer from './components/Footer.jsx'
import WingsCursor from './components/WingsCursor.jsx'
import me from './assets/me.webp'

// Remember the visitor's language between visits (if their browser allows it).
function savedLang() {
  try {
    return localStorage.getItem('aj-lang') === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [lang, setLang] = useState(savedLang)
  const [openWindow, setOpenWindow] = useState(null) // 'about' | 'work' | 'skills' | 'projects' | null
  const stageRef = useRef(null)
  const openerRef = useRef(null) // the button that opened the window, so focus can go back to it
  const t = TEXT[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('aj-lang', lang)
    } catch {
      /* storage blocked: the site still works, it just won't remember */
    }
  }, [lang])

  function open(kind, button) {
    openerRef.current = button
    setOpenWindow(kind)
  }

  function close() {
    setOpenWindow(null)
    openerRef.current?.focus()
  }

  return (
    <>
      <main className="stage" ref={stageRef}>
        <Name />
        <BinaryArt id="bow" art={BOW} fitToWidth />
        <BinaryArt id="flower" art={FLOWER} fitToWidth />
        <img className="me" src={me} alt={t.meAlt} draggable="false" />

        <NavTabs t={t} openWindow={openWindow} onOpen={open} />

        {openWindow && (
          <Window kind={openWindow} t={t} stageRef={stageRef} onClose={close}>
            <WindowContent kind={openWindow} t={t} />
          </Window>
        )}

        <Footer t={t} lang={lang} onToggleLang={() => setLang((l) => (l === 'en' ? 'es' : 'en'))} />
      </main>

      <WingsCursor />
    </>
  )
}
