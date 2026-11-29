import { useEffect, useRef, useState } from 'react'
import back from '../assets/back.webp'
import turn from '../assets/turn.webp'
import side from '../assets/side.webp'
import front from '../assets/front.webp'

// Stop-motion "turn around": hovering over Amanda flips back → turning → side → front, one frame at a time.
// Moving away flips back the other way. All frames are stacked and only one is shown,
// so there's no loading flicker. All four come from the same shot and share one crop, so they line up exactly.
const FRAMES = [
  { src: back, className: 'frame-back' },
  { src: turn, className: 'frame-turn' },
  { src: side, className: 'frame-side' },
  { src: front, className: 'frame-front' },
]
const STEP_MS = 120 // time per frame — the stop-motion speed

export default function TurnAround({ alt }) {
  const [frame, setFrame] = useState(0)
  const [target, setTarget] = useState(0) // 0 = facing away, last = facing the camera
  const wrapRef = useRef(null)
  const masksRef = useRef([]) // per-frame transparency, so only her shape counts as "on me"

  // Step one frame at a time towards the target.
  useEffect(() => {
    if (frame === target) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setFrame(target) // no animation: jump straight there
      return
    }
    const t = setTimeout(() => setFrame((f) => f + Math.sign(target - f)), STEP_MS)
    return () => clearTimeout(t)
  }, [frame, target])

  // Turn around once on its own after the binary art has decoded in,
  // so visitors discover the effect. Skipped if they're already hovering.
  const hoveredRef = useRef(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const show = setTimeout(() => !hoveredRef.current && setTarget(FRAMES.length - 1), 2400)
    const hide = setTimeout(() => !hoveredRef.current && setTarget(0), 3900)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  // Read each frame's transparency once, for accurate hover detection.
  useEffect(() => {
    FRAMES.forEach(({ src }, i) => {
      const img = new Image()
      img.onload = () => {
        const c = document.createElement('canvas')
        c.width = img.naturalWidth
        c.height = img.naturalHeight
        const ctx = c.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(img, 0, 0)
        masksRef.current[i] = ctx.getImageData(0, 0, c.width, c.height)
      }
      img.src = src
    })
  }, [])

  // Is the pointer over a visible (non-transparent) part of the current frame?
  function overFigure(e) {
    const img = wrapRef.current?.children[frame]
    const mask = masksRef.current[frame]
    if (!img || !mask) return true
    const r = img.getBoundingClientRect()
    const x = Math.floor(((e.clientX - r.left) / r.width) * mask.width)
    const y = Math.floor(((e.clientY - r.top) / r.height) * mask.height)
    if (x < 0 || y < 0 || x >= mask.width || y >= mask.height) return false
    return mask.data[(y * mask.width + x) * 4 + 3] > 40
  }

  const last = FRAMES.length - 1

  return (
    <div
      ref={wrapRef}
      className="me"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        hoveredRef.current = true
        setTarget(overFigure(e) ? last : 0)
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setTarget(0)}
      onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && setTarget((t) => (t ? 0 : last))} // tap on phones
    >
      {FRAMES.map((f, i) => (
        <img
          key={f.className}
          src={f.src}
          className={`${f.className}${i === frame ? ' on' : ''}`}
          alt={i === 0 ? alt : ''}
          aria-hidden={i === 0 ? undefined : 'true'}
          draggable="false"
        />
      ))}
    </div>
  )
}
