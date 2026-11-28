import { useLayoutEffect, useRef } from 'react'

// "Amanda Juvera" in Ballet, scaled so it spans the width of the page.
export default function Name() {
  const headingRef = useRef(null)
  const textRef = useRef(null)

  useLayoutEffect(() => {
    const heading = headingRef.current
    const stage = heading.parentElement // the page ("stage") the name sits in

    function fit() {
      if (window.innerWidth <= 700) {
        heading.style.fontSize = '' // phones use the size from the CSS
        return
      }
      heading.style.fontSize = '100px'
      const textWidth = textRef.current.getBoundingClientRect().width || 1
      heading.style.fontSize = Math.min((100 * stage.clientWidth * 0.96) / textWidth, 640) + 'px'
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    document.fonts?.ready.then(fit) // re-fit once Ballet has loaded
    return () => observer.disconnect()
  }, [])

  return (
    <h1 className="name" ref={headingRef}>
      <span ref={textRef}>Amanda Juvera</span>
    </h1>
  )
}
