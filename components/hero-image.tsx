'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { PHOTOGRAPHS } from '@/lib/site'

export function HeroImage() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, 900)
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(0, ${y * 0.06}px, 0) scale(1.03)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_74%,transparent)] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent,black_42%)]">
      <div ref={layerRef} className="absolute inset-0 will-change-transform">
        <Image
          src={PHOTOGRAPHS.hero.src}
          alt={PHOTOGRAPHS.hero.alt}
          fill
          priority
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover object-[left_52%] lg:object-[left_54%]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/40 lg:via-ink/10 lg:to-transparent" />
    </div>
  )
}
