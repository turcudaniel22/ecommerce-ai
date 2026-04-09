import { useEffect, useRef } from 'react'

export function useScrollReveal<T extends HTMLElement>() {
  const containerRef = useRef<T | null>(null)

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    const revealItems = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (!revealItems.length) {
      return
    }

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const revealAll = () => {
      revealItems.forEach((item) => item.classList.add('is-visible'))
    }

    if (reduceMotionQuery.matches || typeof IntersectionObserver === 'undefined') {
      revealAll()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            entry.target.classList.add('is-visible')
            return
          }

          entry.target.classList.remove('is-visible')
        })
      },
      {
        threshold: [0, 0.12, 0.24, 0.4],
        rootMargin: '0px 0px -8% 0px'
      }
    )

    revealItems.forEach((item) => observer.observe(item))

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        return
      }

      revealAll()
      observer.disconnect()
    }

    if ('addEventListener' in reduceMotionQuery) {
      reduceMotionQuery.addEventListener('change', handleMotionChange)
    } else {
      reduceMotionQuery.addListener(handleMotionChange)
    }

    return () => {
      observer.disconnect()

      if ('removeEventListener' in reduceMotionQuery) {
        reduceMotionQuery.removeEventListener('change', handleMotionChange)
      } else {
        reduceMotionQuery.removeListener(handleMotionChange)
      }
    }
  }, [])

  return containerRef
}
