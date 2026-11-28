import { useEffect, useLayoutEffect, useRef } from 'react'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Shows a drawing made of 0s and 1s, and flips a few digits every moment so it feels alive.
// fitToWidth: size the digits so the drawing fills the width its CSS gives it.
export default function BinaryArt({ id, art, fitToWidth = false, className = 'art' }) {
  const ref = useRef(null)

  // Flicker. We change the text directly instead of using React state,
  // because re-rendering thousands of characters 6 times a second is wasteful.
  useEffect(() => {
    const el = ref.current
    const chars = art.split('')
    const digitPositions = []
    chars.forEach((c, i) => {
      if (c === '0' || c === '1') digitPositions.push(i)
    })
    el.textContent = art
    if (prefersReducedMotion() || digitPositions.length === 0) return

    const timer = setInterval(() => {
      for (let n = 0; n < 18; n++) {
        const i = digitPositions[(Math.random() * digitPositions.length) | 0]
        chars[i] = chars[i] === '0' ? '1' : '0'
      }
      el.textContent = chars.join('')
    }, 160)
    return () => clearInterval(timer)
  }, [art])

  // Fit the font size to the available width.
  useLayoutEffect(() => {
    if (!fitToWidth) return
    const el = ref.current
    const columns = Math.max(...art.split('\n').map((line) => line.length))
    const ctx = document.createElement('canvas').getContext('2d')

    function size() {
      ctx.font = '100px "IBM Plex Mono", monospace'
      const charWidth = ctx.measureText('0').width / 100 || 0.6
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
