import { useEffect, useRef } from 'react'

export default function CursorSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) { el.style.display = 'none'; return }

    let x = window.innerWidth / 2, y = window.innerHeight / 2
    let tx = x, ty = y, raf
    const move = (e) => { tx = e.clientX; ty = e.clientY }
    const loop = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(200,162,74,0.16), transparent 65%)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40" />
}
