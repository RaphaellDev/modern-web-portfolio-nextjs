'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { COMPARISONS } from '@/lib/site'
import { cn } from '@/lib/utils'

export function BeforeAfter() {
  const [activeId, setActiveId] = useState<(typeof COMPARISONS)[number]['id']>(COMPARISONS[0].id)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const interacted = useRef(false)

  const active = COMPARISONS.find((item) => item.id === activeId) ?? COMPARISONS[0]

  useEffect(() => {
    const node = frameRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          if (interacted.current) return
          const t = Math.min((now - start) / 1400, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setPosition(92 - 42 * eased)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        setPosition(92)
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  const markInteracted = () => {
    interacted.current = true
    setTouched(true)
  }

  return (
    <div>
      <div role="group" aria-label="Escolha o exemplo" className="mb-4 flex flex-wrap gap-2">
        {COMPARISONS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === activeId}
            onClick={() => {
              markInteracted()
              setActiveId(item.id)
              setPosition(50)
            }}
            className={cn(
              'min-h-11 rounded-full border px-3 text-xs font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:px-5 sm:text-sm',
              item.id === activeId
                ? 'border-transparent bg-ink text-ink-foreground'
                : 'border-border text-muted-foreground hover:border-gold hover:text-foreground',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        ref={frameRef}
        className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-ink select-none has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-gold has-[input:focus-visible]:ring-offset-2 has-[input:focus-visible]:ring-offset-background sm:aspect-[16/9]"
      >
        <Image
          key={`after-${active.id}`}
          src={active.src}
          alt={active.alt}
          fill
          sizes="(min-width: 1152px) 1100px, 100vw"
          className="object-cover object-center"
        />

        <div
          className={cn('absolute inset-0', !dragging && 'transition-[clip-path] duration-200 ease-out')}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden
        >
          <Image
            key={`before-${active.id}`}
            src={active.beforeSrc}
            alt=""
            fill
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="object-cover object-center"
          />
        </div>

        <span className="pointer-events-none absolute top-4 left-4 rounded-sm bg-black/75 px-2 py-1 text-[0.55rem] font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-sm sm:px-2.5 sm:text-[0.65rem] sm:tracking-[0.2em]">
          Antes — simulação
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-sm bg-gold-fill px-2 py-1 text-[0.55rem] font-semibold tracking-[0.08em] text-primary-foreground uppercase sm:px-2.5 sm:text-[0.65rem] sm:tracking-[0.2em]">
          Depois — referência
        </span>

        <div
          className={cn('pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_14px_oklch(1_0_0/0.7)]', !dragging && 'transition-[left] duration-200 ease-out')}
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <span
            className={cn(
              'absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/60 text-white backdrop-blur-md transition-transform duration-300',
              dragging && 'scale-110',
            )}
          >
            <ChevronsLeftRight className="size-5" aria-hidden />
          </span>
        </div>

        <span
          className={cn(
            'pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-xs whitespace-nowrap text-white backdrop-blur-md transition-opacity duration-500',
            touched ? 'opacity-0' : 'opacity-100',
          )}
          aria-hidden
        >
          Arraste para comparar
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={position}
          onChange={(event) => {
            markInteracted()
            setPosition(Number(event.target.value))
          }}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          aria-label="Comparar antes e depois. Use as setas do teclado ou arraste."
          aria-valuetext={`${Math.round(position)}% do antes visível`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          style={{ touchAction: 'pan-y' }}
        />
      </div>

    </div>
  )
}
