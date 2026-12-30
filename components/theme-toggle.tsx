'use client'

import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    root.classList.add('theme-transition')
    const next = root.classList.contains('dark') ? 'light' : 'dark'
    root.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem('theme', next)
    } catch {}
    window.setTimeout(() => root.classList.remove('theme-transition'), 500)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar entre modo claro e escuro"
      className="relative flex size-11 items-center justify-center overflow-hidden rounded-md border border-border text-foreground transition-colors hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
    >
      <Sun
        className="absolute size-[1.15rem] rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0"
        aria-hidden
      />
      <Moon
        className="absolute size-[1.15rem] rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100"
        aria-hidden
      />
    </button>
  )
}
