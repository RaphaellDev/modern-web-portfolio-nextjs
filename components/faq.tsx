import { Plus } from 'lucide-react'
import { WhatsAppButtonLink } from '@/components/whatsapp-link'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { FAQ } from '@/lib/site'
import { MESSAGES } from '@/lib/whatsapp'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="scroll-mt-20 bg-muted px-5 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 id="faq-titulo" className="mt-5 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl">
            Dúvidas antes de agendar.
          </h2>
          <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
            Não encontrou o que procurava? Pergunte direto pelo WhatsApp.
          </p>
          <WhatsAppButtonLink className="mt-7" variant="outline" message={MESSAGES.quote}>
            Falar pelo WhatsApp
          </WhatsAppButtonLink>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={100}>
          <div className="divide-y divide-border border-y border-border">
            {FAQ.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-semibold marker:hidden focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                  <span className="text-base transition-colors group-hover:text-gold sm:text-lg">{item.q}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-open:border-gold group-open:bg-gold-fill group-open:text-primary-foreground">
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                  </span>
                </summary>
                <p className="faq-body max-w-2xl pr-12 pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
