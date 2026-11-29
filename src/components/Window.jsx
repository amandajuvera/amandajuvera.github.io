import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// A pop-up window: can be dragged by its top bar and closed with the X button
// (and with Esc when escCloses is true).
//   placement 'center' – opens in the middle of the page (About, Work, …)
//   placement 'left'   – opens on the left, leaving room for the assistant
//   placement 'corner' – opens in the bottom-right corner (the Ask me assistant)
export default function Window({
  id = 'win',
  labelledBy = 'win-title',
  className = 'win',
  bodyClass = 'body',
  placement = 'center',
  openKey,
  closeLabel,
  escCloses = true,
  stageRef,
  onClose,
  children,
}) {
  const winRef = useRef(null)
  const closeRef = useRef(null)
  const dragRef = useRef(null)
  const [pos, setPos] = useState(null)

  // Place it each time a different window opens.
  useLayoutEffect(() => {
    const win = winRef.current
    const stage = win.parentElement
    if (window.innerWidth <= 700) {
      setPos(null) // on phones windows sit in the page flow instead
      return
    }
    if (placement === 'corner') {
      setPos({
        x: Math.max(8, stage.clientWidth - win.offsetWidth - 24),
        y: Math.max(8, stage.clientHeight - win.offsetHeight - 70),
      })
    } else if (placement === 'left') {
      setPos({
        x: 24,
        y: Math.max(8, (stage.clientHeight - win.offsetHeight) / 2),
      })
    } else {
      setPos({
        x: Math.max(8, (stage.clientWidth - win.offsetWidth) / 2),
        y: Math.max(8, (stage.clientHeight - win.offsetHeight) / 2),
      })
    }
  }, [openKey, placement])

  // Move keyboard focus into the window (the chat focuses its own text box instead).
  useEffect(() => {
    if (placement === 'center') closeRef.current?.focus() // not when the assistant opened it — keep typing focus in the chat
  }, [openKey, placement])

  useEffect(() => {
    if (!escCloses) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, escCloses])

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

  return (
    <section
      id={id}
      ref={winRef}
      className={className}
      role="dialog"
      aria-labelledby={labelledBy}
      style={pos ? { left: pos.x, top: pos.y } : undefined}
    >
      <div className="bar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => (dragRef.current = null)}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={closeLabel} title={closeLabel}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <div className={bodyClass}>{children}</div>
    </section>
  )
}
