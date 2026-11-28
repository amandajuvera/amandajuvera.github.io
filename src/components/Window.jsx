import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const LIST_WINDOWS = ['work', 'projects', 'skills']

// The pop-up window: opens in the middle of the page, can be dragged by its top bar,
// and closes with the X button or the Esc key.
export default function Window({ kind, t, stageRef, onClose, children }) {
  const winRef = useRef(null)
  const closeRef = useRef(null)
  const dragRef = useRef(null)
  const [pos, setPos] = useState(null)
  const isList = LIST_WINDOWS.includes(kind)

  // Center it each time a different window opens.
  useLayoutEffect(() => {
    const win = winRef.current
    const stage = win.parentElement
    if (window.innerWidth <= 700) {
      setPos(null) // on phones the window sits in the page flow instead
      return
    }
    setPos({
      x: Math.max(8, (stage.clientWidth - win.offsetWidth) / 2),
      y: Math.max(8, (stage.clientHeight - win.offsetHeight) / 2),
    })
  }, [kind, stageRef])

  // Move keyboard focus into the window, and let Esc close it.
  useEffect(() => {
    closeRef.current?.focus()
  }, [kind])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Dragging by the top bar, kept inside the page.
  function startDrag(e) {
    if (e.target.closest('button') || window.innerWidth <= 700) return
    const win = winRef.current.getBoundingClientRect()
    dragRef.current = {
      dx: e.clientX - win.left,
      dy: e.clientY - win.top,
      stage: stageRef.current.getBoundingClientRect(),
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function moveDrag(e) {
    const d = dragRef.current
    if (!d) return
    const win = winRef.current
    const x = Math.max(0, Math.min(e.clientX - d.stage.left - d.dx, d.stage.width - win.offsetWidth))
    const y = Math.max(0, Math.min(e.clientY - d.stage.top - d.dy, d.stage.height - win.offsetHeight))
    setPos({ x, y })
  }

  const bodyClass = ['body', kind === 'about' ? 'about' : 'solo', isList && 'wide'].filter(Boolean).join(' ')

  return (
    <section
      id="win"
      ref={winRef}
      className={isList ? 'win big' : 'win'}
      role="dialog"
      aria-labelledby="win-title"
      style={pos ? { left: pos.x, top: pos.y } : undefined}
    >
      <div className="bar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => (dragRef.current = null)}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} title={t.close}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <div className={bodyClass}>{children}</div>
    </section>
  )
}
