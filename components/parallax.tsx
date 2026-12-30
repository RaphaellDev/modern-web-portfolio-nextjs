'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ParallaxProps = {
  children: ReactNode
  className?: string
  distance?: number
}

// Move o conteúdo de leve conforme o scroll. O pai deve ter overflow-hidden; o conteúdo é ampliado para não mostrar bordas.
export function Parallax({ children, className, distance = 28 }: ParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const inner = innerRef.current
    if (!wrapper || !inner || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let visible = false

    const update = () => {
      raf = 0
      const rect = wrapper.getBoundingClientRect()
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      const clamped = Math.max(-1, Math.min(1, progress))
      inner.style.transform = `translate3d(0, ${(-clamped * distance).toFixed(1)}px, 0) scale(1.12)`
    }
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) onScroll()
    })
    observer.observe(wrapper)
    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [distance])

  return (
    <div ref={wrapperRef} className={cn('absolute inset-0 overflow-hidden', className)}>
      <div ref={innerRef} className="relative size-full scale-[1.12] will-change-transform">
        {children}
      </div>
    </div>
  )
}
