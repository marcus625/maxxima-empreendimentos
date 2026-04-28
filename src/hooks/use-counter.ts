import { useState, useEffect } from 'react'

export function useCounter(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState<number>(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    let animationFrame: number

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      // Easing function for smoother counter (easeOutExpo)
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)

      const current = easeOut * end
      setCount(Number.isInteger(end) ? Math.floor(current) : Number(current.toFixed(1)))

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step)
      }
    }

    animationFrame = window.requestAnimationFrame(step)

    return () => window.cancelAnimationFrame(animationFrame)
  }, [end, duration, start])

  return count
}
