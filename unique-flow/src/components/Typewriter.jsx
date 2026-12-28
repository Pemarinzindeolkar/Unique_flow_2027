import { useEffect, useState } from 'react'

export default function Typewriter({ text, speed = 90, delay = 300, className = '' }) {
  const [count, setCount] = useState(0)
  const done = count >= text.length

  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setCount(count + 1), count === 0 ? delay : speed)
    return () => clearTimeout(t)
  }, [count, done, text, speed, delay])

  return (
    <span className={`${done ? '' : 'type-caret'} ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
    </span>
  )
}
