'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { WhatsAppButtonLink } from '@/components/whatsapp-link'
import { NAV_LINKS } from '@/lib/site'
import { MESSAGES } from '@/lib/whatsapp'

export function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        className="flex size-11 items-center justify-center rounded-md border border-border text-foreground focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="absolute inset-x-0 top-full flex flex-col border-b border-border bg-background px-5 pt-2 pb-6 shadow-2xl animate-in fade-in slide-in-from-top-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-display text-2xl"
            >
              {link.label}
            </a>
          ))}
          <WhatsAppButtonLink
            message={MESSAGES.schedule}
            onClick={() => setOpen(false)}
            className="mt-5 flex min-h-12 w-full items-center justify-center rounded-md bg-gold-fill text-sm font-semibold text-primary-foreground"
          >
            Agendar pelo WhatsApp
          </WhatsAppButtonLink>
        </nav>
      )}
    </div>
  )
}
