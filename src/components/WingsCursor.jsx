import { useEffect, useRef, useState } from 'react'
import BinaryArt from './BinaryArt.jsx'
import { WINGS } from '../art.js'

// Replaces the mouse pointer with binary angel wings.
// Only on devices with a real mouse — phones and tablets keep their normal touch behavior.
export default function WingsCursor() {
  const ref = useRef(null)
  const [enabled] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches)

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    const root = document.documentElement
    root.classList.add('wing-on') // hides the normal cursor (see styles.css)

    function move(e) {
      el.classList.add('on')
      const scale = e.target.closest?.('a,button') ? 1.25 : 1 // grow a little over links and buttons
      el.style.transform = `translate(${e.clientX - el.offsetWidth / 2}px, ${e.clientY - el.offsetHeight / 2}px) scale(${scale})`
    }
    const hide = () => el.classList.remove('on')

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      root.classList.remove('wing-on')
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div id="wings" ref={ref} aria-hidden="true">
      <BinaryArt art={WINGS} className="" />
      <i />
    </div>
  )
}
