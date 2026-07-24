'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

/**
 * Adds `is-in` when the element first enters the viewport, which is all the
 * CSS needs to run a reveal or draw a pattern trace. One observer per element,
 * disconnected after it fires — nothing stays subscribed to scroll.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  threshold = 0.18,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  threshold?: number
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as object) : undefined}
    >
      {children}
    </Tag>
  )
}
