import { useEffect, useRef, useState } from 'react'

// The chat window. It only shows the conversation and collects questions —
// the agent logic lives in App.jsx (useAgent) so the chat survives while other windows open.
export default function AskWindow({ t, chat, busy, onAsk }) {
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const logRef = useRef(null)
  const inputRef = useRef(null)

  // Keep the newest message in view.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [chat, busy])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function submit(e) {
    e.preventDefault()
    const question = draft.trim()
    if (!question) {
      setError(t.askEmpty)
      return
    }
    setDraft('')
    onAsk(question)
  }

  function renderItem(item, i) {
    switch (item.kind) {
      case 'user':
        return <p key={i} className="msg user">&gt; {item.text}</p>
      case 'agent':
        return <p key={i} className="msg agent">{item.text}</p>
      case 'opened':
        return <p key={i} className="msg note">→ {t.askOpened.replace('{x}', t.tabs[item.window])}</p>
      case 'language':
        return <p key={i} className="msg note">→ {item.language === 'es' ? t.askSwitchedEs : t.askSwitched}</p>
      case 'email':
        return (
          <p key={i} className="msg note">
            →{' '}
            <a href={`mailto:${item.to}?subject=${encodeURIComponent(item.subject)}&body=${encodeURIComponent(item.body)}`}>
              {t.askEmailLink}
            </a>
          </p>
        )
      case 'error':
        return <p key={i} className="msg error" role="alert">{t[item.message]}</p>
      default:
        return null
    }
  }

  return (
    <div className="ask">
      <h2 id="ask-title">{t.askTitle}</h2>
      <div className="log" ref={logRef} aria-live="polite">
        <p className="msg agent">{t.askIntro}</p>
        {chat.map(renderItem)}
        {busy && <p className="msg note thinking">{t.askThinking}</p>}
      </div>
      <form className="ask-form" onSubmit={submit} noValidate>
        <label htmlFor="ask-input" className="sr-only">{t.askLabel}</label>
        <input
          id="ask-input"
          ref={inputRef}
          value={draft}
          maxLength={500}
          placeholder={t.askPlaceholder}
          autoComplete="off"
          onChange={(e) => {
            setDraft(e.target.value)
            setError('')
          }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'ask-error' : undefined}
        />
        <button type="submit" disabled={busy}>{t.askSend}</button>
      </form>
      {error && <p id="ask-error" className="ask-error">{error}</p>}
      <p className="ask-note">{t.askNote}</p>
    </div>
  )
}
