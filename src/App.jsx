import { useCallback, useEffect, useRef, useState } from 'react'
import { TEXT } from './content.js'
import { BOW, FLOWER } from './art.js'
import Name from './components/Name.jsx'
import BinaryArt from './components/BinaryArt.jsx'
import NavTabs from './components/NavTabs.jsx'
import Window from './components/Window.jsx'
import WindowContent from './components/WindowContent.jsx'
import AskWindow from './components/AskWindow.jsx'
import Footer from './components/Footer.jsx'
import WingsCursor from './components/WingsCursor.jsx'
import useAgent from './useAgent.js'
import TurnAround from './components/TurnAround.jsx'

const LIST_WINDOWS = ['work', 'projects', 'skills']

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
  const [askOpen, setAskOpen] = useState(false)
  const stageRef = useRef(null)
  const openerRef = useRef(null) // the button that opened the window, so focus can go back to it
  const askOpenerRef = useRef(null)
  const t = TEXT[lang]

  // The assistant may open windows and switch language — these are the only page actions it gets.
  const agent = useAgent({ lang, actions: { openWindow: setOpenWindow, setLang } })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('aj-lang', lang)
    } catch {
      /* storage blocked: the site still works, it just won't remember */
    }
  }, [lang])

  function open(kind, button) {
    if (kind === 'ask') {
      askOpenerRef.current = button
      setAskOpen((o) => !o)
      return
    }
    openerRef.current = button
    setOpenWindow(kind)
  }

  const close = useCallback(() => {
    setOpenWindow(null)
    openerRef.current?.focus()
  }, [])

  const closeAsk = useCallback(() => {
    setAskOpen(false)
    askOpenerRef.current?.focus()
  }, [])

  const isList = LIST_WINDOWS.includes(openWindow)

  return (
    <>
      <main className={['stage', askOpen && 'has-ask', (openWindow || askOpen) && 'has-window'].filter(Boolean).join(' ')} ref={stageRef}>
        <Name />
        <p className="tagline">{t.tagline}</p>
        <BinaryArt id="bow" art={BOW} fitToWidth animated />
        <BinaryArt id="flower" art={FLOWER} fitToWidth animated />
        <TurnAround alt={t.backAlt} />

        <NavTabs t={t} openWindow={openWindow} askOpen={askOpen} onOpen={open} />

        {openWindow && (
          <Window
            openKey={openWindow}
            placement={askOpen ? 'left' : 'center'} // make room for the assistant on the right
            className={isList ? 'win big' : 'win'}
            bodyClass={['body', openWindow === 'about' ? 'about' : 'solo', isList && 'wide'].filter(Boolean).join(' ')}
            closeLabel={t.close}
            stageRef={stageRef}
            onClose={close}
          >
            <WindowContent kind={openWindow} t={t} />
          </Window>
        )}

        {askOpen && (
          <Window
            id="ask-win"
            labelledBy="ask-title"
            className="win ask-win"
            bodyClass="body ask-body"
            placement="corner"
            openKey="ask"
            closeLabel={t.closeAsk}
            escCloses={!openWindow} // Esc closes the content window first, then the assistant
            stageRef={stageRef}
            onClose={closeAsk}
          >
            <AskWindow t={t} chat={agent.chat} busy={agent.busy} onAsk={agent.ask} />
          </Window>
        )}

        <Footer t={t} lang={lang} onToggleLang={() => setLang((l) => (l === 'en' ? 'es' : 'en'))} />
      </main>

      <WingsCursor />
    </>
  )
}
