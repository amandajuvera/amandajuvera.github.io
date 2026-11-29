import { useEffect, useLayoutEffect, useRef } from 'react'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const TICK_MS = 110 // how often the art updates
const FLICKER_PER_TICK = 12 // random digit flips everywhere
const REVEAL_MS = 1800 // how long the "decode" intro takes
const RIPPLE_RADIUS = 5 // in characters, around the cursor
const RIPPLE_FLIPS = 26 // flips near the cursor per tick
const WAVE_EVERY_MS = 6500 // a scan wave sweeps down this often
const WAVE_MS = 1400 // how long one sweep takes

// Shows a drawing made of 0s and 1s.
//   fitToWidth – size the digits so the drawing fills the width its CSS gives it
//   animated   – decode intro on load, cursor ripple, and a scan wave every few seconds
// The background flicker always runs (unless the visitor prefers reduced motion).
export default function BinaryArt({ id, art, fitToWidth = false, animated = false, className = 'art' }) {
  const ref = useRef(null)
  const charWidthRef = useRef(0.6) // width of one character, as a fraction of the font size

  useEffect(() => {
    const el = ref.current
    const chars = art.split('')
    const lines = art.split('\n')

    // Where each digit is, so we can find "the digits near the cursor" or "row 40".
    const digits = [] // indexes into chars
    const rowOf = [] // row of each char index
    const lineStart = [] // index where each row starts
    let i = 0
    lines.forEach((line, row) => {
      lineStart.push(i)
      for (let c = 0; c < line.length; c++, i++) {
        rowOf[i] = row
        if (line[c] === '0' || line[c] === '1') digits.push(i)
      }
      i++ // the line break
    })

    const flip = (idx) => {
      chars[idx] = chars[idx] === '0' ? '1' : '0'
    }

    if (prefersReducedMotion() || digits.length === 0) {
      el.textContent = art
      return
    }

    // --- Decode intro: digits appear in a random order ---
    const hidden = new Set(animated ? digits : [])
    const revealOrder = animated ? [...digits].sort(() => Math.random() - 0.5) : []
    const perTick = Math.ceil(revealOrder.length / (REVEAL_MS / TICK_MS))
    let revealed = 0

    // --- Cursor ripple: remember where the pointer is over this drawing ---
    let pointer = null // { row, col, until }
    function onMove(e) {
      const rect = el.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return
      const size = parseFloat(getComputedStyle(el).fontSize) || 10
      pointer = {
        row: Math.floor((e.clientY - rect.top) / size),
        col: Math.floor((e.clientX - rect.left) / (size * charWidthRef.current)),
        until: performance.now() + 500,
      }
    }
    if (animated) window.addEventListener('pointermove', onMove, { passive: true })

    const start = performance.now()

    function render() {
      if (hidden.size === 0) {
        el.textContent = chars.join('')
        return
      }
      let out = ''
      for (let k = 0; k < chars.length; k++) out += hidden.has(k) ? ' ' : chars[k]
      el.textContent = out
    }

    function tick() {
      // Paused while a pop-up window is open: the art is blurred then, and redrawing it would waste effort.
      if (el.closest('.has-window')) return
      const now = performance.now()

      // decode intro
      if (revealed < revealOrder.length) {
        for (let n = 0; n < perTick && revealed < revealOrder.length; n++) hidden.delete(revealOrder[revealed++])
      }

      // gentle flicker everywhere
      for (let n = 0; n < FLICKER_PER_TICK; n++) flip(digits[(Math.random() * digits.length) | 0])

      if (animated) {
        // ripple around the cursor
        if (pointer && now < pointer.until) {
          for (let n = 0; n < RIPPLE_FLIPS; n++) {
            const row = pointer.row + Math.round((Math.random() * 2 - 1) * RIPPLE_RADIUS * 0.6)
            const col = pointer.col + Math.round((Math.random() * 2 - 1) * RIPPLE_RADIUS)
            if (row < 0 || row >= lines.length || col < 0 || col >= lines[row].length) continue
            const idx = lineStart[row] + col
            if (chars[idx] === '0' || chars[idx] === '1') flip(idx)
          }
        }

        // scan wave: one band of rows sweeping top to bottom
        const t = (now - start - REVEAL_MS) % WAVE_EVERY_MS
        if (now - start > REVEAL_MS && t < WAVE_MS) {
          const band = Math.floor((t / WAVE_MS) * lines.length)
          for (let row = band; row < Math.min(band + 3, lines.length); row++) {
            for (let k = lineStart[row]; k < lineStart[row] + lines[row].length; k++) {
              if ((chars[k] === '0' || chars[k] === '1') && Math.random() < 0.7) flip(k)
            }
          }
        }
      }

      render()
    }

    render()
    const timer = setInterval(tick, TICK_MS)
    return () => {
      clearInterval(timer)
      window.removeEventListener('pointermove', onMove)
    }
  }, [art, animated])

  // Fit the font size to the available width.
  useLayoutEffect(() => {
    if (!fitToWidth) return
    const el = ref.current
    const columns = Math.max(...art.split('\n').map((line) => line.length))
    const ctx = document.createElement('canvas').getContext('2d')

    function size() {
      ctx.font = '100px "IBM Plex Mono", monospace'
      const charWidth = ctx.measureText('0').width / 100 || 0.6
      charWidthRef.current = charWidth
      el.style.fontSize = el.clientWidth / (columns * charWidth) + 'px'
    }

    size()
    const observer = new ResizeObserver(size)
    observer.observe(el.parentElement)
    document.fonts?.ready.then(size)
    return () => observer.disconnect()
  }, [art, fitToWidth])

  return <pre id={id} className={className} ref={ref} aria-hidden="true" />
}
