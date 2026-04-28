import { useState, useEffect, useRef } from 'react'

interface UseInViewOptions extends IntersectionObserverInit {
  triggerOnce?: boolean
}

export function useInView({ triggerOnce = true, ...options }: UseInViewOptions = {}) {
  const ref = useRef<HTMLElement | null>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsInView(false)
        }
      },
      { threshold: 0.1, ...options },
    )

    observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [options, triggerOnce])

  return { ref, isInView }
}
