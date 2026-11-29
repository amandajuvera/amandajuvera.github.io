import { useRef, useState } from 'react'
import { runAgent, AgentError } from './agent.js'
import { LINKS } from './content.js'

const WINDOWS = ['about', 'work', 'skills', 'projects']

// Holds the chat and runs the agent. It lives in App (not in the chat window),
// so the conversation keeps going even when the agent opens another window.
//   actions.openWindow(name), actions.setLang(lang) – what the tools are allowed to do to the page
export default function useAgent({ lang, actions }) {
  const [chat, setChat] = useState([]) // what the visitor sees
  const [busy, setBusy] = useState(false)
  const historyRef = useRef([]) // what Claude sees (API format)

  const add = (item) => setChat((c) => [...c, item])

  // Each tool returns a short sentence telling Claude what happened.
  function runTool(name, input) {
    if (name === 'open_window' && WINDOWS.includes(input.window)) {
      actions.openWindow(input.window)
      add({ kind: 'opened', window: input.window })
      return `Opened the ${input.window} window.`
    }
    if (name === 'set_language' && (input.language === 'en' || input.language === 'es')) {
      actions.setLang(input.language)
      add({ kind: 'language', language: input.language })
      return `Switched the site to ${input.language === 'es' ? 'Spanish' : 'English'}.`
    }
    if (name === 'draft_email') {
      add({ kind: 'email', to: LINKS.email, subject: String(input.subject || ''), body: String(input.body || '') })
      return 'Showed the visitor a link that opens this draft in their own email app. Nothing was sent.'
    }
    return `Unknown tool or bad input: ${name}`
  }

  async function ask(question) {
    if (busy) return
    const history = historyRef.current
    const before = history.length // to undo a failed turn
    history.push({ role: 'user', content: question })
    add({ kind: 'user', text: question })
    setBusy(true)
    try {
      await runAgent({ history, lang, runTool, onText: (text) => add({ kind: 'agent', text }) })
    } catch (err) {
      history.length = before // drop the half-finished turn so the conversation stays valid
      const kind = err instanceof AgentError ? err.kind : 'error'
      add({ kind: 'error', message: kind === 'limit' ? 'askLimit' : kind === 'offline' ? 'askOffline' : 'askError' })
    } finally {
      setBusy(false)
    }
  }

  return { chat, busy, ask }
}
