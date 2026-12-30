import { ArrowDown, ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { Eyebrow } from '@/components/eyebrow'
import { HeroImage } from '@/components/hero-image'
import { Reveal } from '@/components/reveal'
import { HERO_CONTENT } from '@/lib/config'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <HeroImage />

      <div className="relative mx-auto -mt-14 flex max-w-7xl flex-col px-5 pb-20 lg:mt-0 lg:min-h-[42rem] lg:justify-center lg:py-24">
        <div className="max-w-xl lg:max-w-[33rem]">
          <Reveal>
            <Eyebrow className="text-gold-bright">{HERO_CONTENT.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-5 font-display text-[2.65rem] leading-[1.04] font-medium text-balance sm:text-6xl lg:text-[4.4rem]">
              {HERO_CONTENT.title} <span className="gold-text italic">{HERO_CONTENT.titleEmphasis}</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-ink-foreground/75 sm:text-lg">
              {HERO_CONTENT.description}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink size="lg" href="#seletor">
                {HERO_CONTENT.primaryAction}
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
              </ButtonLink>
              <ButtonLink size="lg" variant="light" href="#antes-depois">
                {HERO_CONTENT.secondaryAction}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <p className="absolute right-5 bottom-14 hidden text-[0.65rem] tracking-wide text-ink-foreground/45 lg:block">
          Fotografia ilustrativa · Pexels
        </p>
      </div>
    </section>
  )
}
