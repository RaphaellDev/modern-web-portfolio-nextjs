'use client'

import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '@/lib/site'
import { BRAND } from '@/lib/config'
import { MESSAGES } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'
import { BrandMark } from '@/components/brand-mark'
import { WhatsAppButtonLink } from '@/components/whatsapp-link'
import { MobileNav } from '@/components/mobile-nav'
import { ThemeToggle } from '@/components/theme-toggle'

export function SiteHeader() {
  const [active, setActive] = useState('')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      progressRef.current?.style.setProperty('transform', `scaleX(${ratio})`)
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

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is Element => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label={`${BRAND.name} - início`}>
          <BrandMark className="border-gold/60 text-gold" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-wide">{BRAND.shortName}</span>
            <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.34em] text-gold uppercase">{BRAND.descriptor}</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className={cn(
                'relative px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground',
                'after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300',
                active === link.href && 'text-foreground after:scale-x-100',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsAppButtonLink
            message={MESSAGES.schedule}
            className="hidden min-h-11 items-center rounded-md bg-ink px-5 text-sm font-semibold text-ink-foreground transition-colors hover:bg-gold-fill hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:inline-flex"
          >
            Agendar
          </WhatsAppButtonLink>
          <MobileNav />
        </div>
      </div>
      <div
        ref={progressRef}
        className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left scale-x-0 bg-gold-fill"
        aria-hidden
      />
    </header>
  )
}
