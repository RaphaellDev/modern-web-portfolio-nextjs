import Image from 'next/image'
import { Eyebrow } from '@/components/eyebrow'
import { Reveal } from '@/components/reveal'
import { ServiceCta } from '@/components/service-cta'
import { SERVICES } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="scroll-mt-20 px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Eyebrow>Serviços</Eyebrow>
          <h2 id="servicos-titulo" className="mt-4 font-display text-4xl leading-[1.05] font-medium text-balance sm:text-5xl">
            Cada problema tem um cuidado certo.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">
            Escolha o que mais incomoda e o assistente prepara a conversa com a mensagem pronta.
          </p>
        </Reveal>

        <p className="mt-7 text-xs text-muted-foreground">
          Fotografias ilustrativas de banco de imagens; não são registros destes serviços.
        </p>

        <ul className="mt-4 grid gap-4 lg:grid-cols-12">
          {SERVICES.map((service, index) => {
            const ink = index === 1 || index === 2
            return (
              <li key={service.id} className={service.span}>
                <Reveal className="h-full" delay={(index % 2) * 80}>
                  <article
                    className={cn(
                      'group flex h-full flex-col overflow-hidden rounded-xl border transition-colors duration-300',
                      ink ? 'border-white/10 bg-ink text-ink-foreground' : 'border-border bg-card text-card-foreground',
                    )}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
                      <span className="absolute top-3 right-3 rounded-sm bg-black/55 px-2.5 py-1 text-[0.6rem] font-semibold tracking-wide text-white backdrop-blur-sm">
                        Imagem ilustrativa
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-7">
                      <div>
                        <p className={cn('text-[0.65rem] font-semibold tracking-[0.2em] uppercase', ink ? 'text-gold-bright' : 'text-gold')}>
                          {service.name}
                        </p>
                        <h3 className="mt-2 font-display text-3xl leading-tight font-medium">{service.title}</h3>
                      </div>

                      <dl className={cn('mt-5 grid gap-4 text-sm leading-relaxed', ink ? 'text-ink-foreground/75' : 'text-muted-foreground')}>
                        <div>
                          <dt className={cn('text-[0.65rem] font-semibold tracking-[0.16em] uppercase', ink ? 'text-gold-bright' : 'text-gold')}>
                            O que incomoda
                          </dt>
                          <dd className="mt-1">{service.problem}</dd>
                        </div>
                        <div>
                          <dt className={cn('text-[0.65rem] font-semibold tracking-[0.16em] uppercase', ink ? 'text-gold-bright' : 'text-gold')}>
                            O que você ganha
                          </dt>
                          <dd className="mt-1">{service.benefit}</dd>
                        </div>
                      </dl>

                      <ul className={cn('mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm', ink ? 'text-ink-foreground/85' : 'text-foreground/85')}>
                        {service.items.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className={cn('size-1.5 rotate-45', ink ? 'bg-gold-bright' : 'bg-gold')} aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <ServiceCta problemId={service.problemId} label={service.cta} ink={ink} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
