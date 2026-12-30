'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { GALLERY } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const open = (index: number, trigger: HTMLElement) => {
    lastTrigger.current = trigger
    setOpenIndex(index)
  }

  const close = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  const move = useCallback((delta: number) => {
    setOpenIndex((current) => (current === null ? current : (current + delta + GALLERY.length) % GALLERY.length))
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (openIndex !== null && !dialog.open) dialog.showModal()
  }, [openIndex])

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      }
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIndex, move, close])

  const current = openIndex === null ? null : GALLERY[openIndex]

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="scroll-mt-20 px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Galeria demonstrativa</Eyebrow>
            <h2 id="galeria-titulo" className="mt-4 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl">
              Detalhes que fazem diferença.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Fotografias ilustrativas do Pexels. Não são trabalhos reais nem de clientes.
          </p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:grid-rows-[18rem_18rem_32rem] lg:gap-4">
          {GALLERY.map((item, index) => (
            <li key={item.src} className={cn('min-h-0', item.className)}>
              <Reveal className="size-full" delay={(index % 3) * 80}>
                <button
                  type="button"
                  onClick={(event) => open(index, event.currentTarget)}
                  className="group relative block size-full overflow-hidden rounded-xl bg-ink focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                  aria-label={`Ampliar imagem: ${item.label}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={item.sizes}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left text-sm font-medium text-white">
                    {item.label}
                    <Maximize2 className="size-4 shrink-0 -translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" aria-hidden />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Imagem ampliada"
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClose={() => {
          setOpenIndex(null)
          lastTrigger.current?.focus()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        className="m-auto size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="relative flex size-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(event) => event.target === event.currentTarget && close()}>
            <div key={current.src} className="relative h-[min(74vh,52rem)] w-full max-w-5xl overflow-hidden rounded-xl motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-300">
              <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
            </div>
            <p className="text-center text-sm text-white/80">
              {current.label} <span className="text-white/45">· fotografia ilustrativa · </span>
              <a href={current.source} target="_blank" rel="noopener noreferrer" className="underline decoration-white/35 underline-offset-2 transition-colors hover:text-gold-bright">
                Pexels
              </a>
            </p>

            <button
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="absolute top-4 right-4 flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:outline-none"
            >
              <X className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Imagem anterior"
              className="absolute top-1/2 left-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:outline-none sm:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Próxima imagem"
              className="absolute top-1/2 right-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:outline-none sm:right-6"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
