'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Armchair,
  Bike,
  CalendarCheck,
  Car,
  ClipboardList,
  Droplets,
  Eraser,
  MessageCircle,
  MessageCircleQuestion,
  RotateCcw,
  Shield,
  Sun,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import { FinderOption } from '@/components/finder-option'
import { FinderProgress } from '@/components/finder-progress'
import { WhatsAppButtonLink } from '@/components/whatsapp-link'
import { FINDER_SELECT_EVENT } from '@/lib/finder-events'
import {
  GOALS,
  PROBLEMS,
  RECOMMENDATIONS,
  VEHICLES,
  VEHICLE_NOTES,
  getService,
  type GoalId,
  type ProblemId,
  type VehicleId,
} from '@/lib/site'
import { buildFinderMessage } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

const VEHICLE_ICONS: Record<VehicleId, LucideIcon> = { passeio: Car, suv: Truck, moto: Bike }
const PROBLEM_ICONS: Record<ProblemId, LucideIcon> = {
  'sem-brilho': Sun,
  riscos: Eraser,
  interior: Armchair,
  protecao: Shield,
  lavagem: Droplets,
}
const GOAL_ICONS: Record<GoalId, LucideIcon> = {
  orcamento: ClipboardList,
  avaliacao: CalendarCheck,
  duvidas: MessageCircleQuestion,
}

const STEP_TITLES = ['Qual é o seu veículo?', 'O que mais incomoda hoje?', 'O que você deseja agora?']
const TOTAL_STEPS = 3
const ADVANCE_DELAY = 260

type Answers = { vehicle?: VehicleId; problem?: ProblemId; goal?: GoalId }

export function ServiceFinder() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [answers, setAnswers] = useState<Answers>({})
  const [fromCard, setFromCard] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const mountedRef = useRef(false)

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      return
    }
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  useEffect(() => {
    const onSelect = (event: Event) => {
      window.clearTimeout(timerRef.current)
      setDirection('back')
      setAnswers({ problem: (event as CustomEvent<ProblemId>).detail })
      setFromCard(true)
      setStep(0)
    }
    window.addEventListener(FINDER_SELECT_EVENT, onSelect)
    return () => {
      window.removeEventListener(FINDER_SELECT_EVENT, onSelect)
      window.clearTimeout(timerRef.current)
    }
  }, [])

  const choose = useCallback(
    <K extends keyof Answers>(key: K, value: NonNullable<Answers[K]>) => {
      setAnswers((current) => ({ ...current, [key]: value }))
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setDirection('forward')
        setStep((current) => Math.min(current + 1, TOTAL_STEPS))
      }, ADVANCE_DELAY)
    },
    [],
  )

  const goBack = () => {
    window.clearTimeout(timerRef.current)
    setDirection('back')
    setStep((current) => Math.max(current - 1, 0))
  }

  const restart = () => {
    window.clearTimeout(timerRef.current)
    setDirection('back')
    setAnswers({})
    setFromCard(false)
    setStep(0)
  }

  const finished = step >= TOTAL_STEPS
  const complete = answers.vehicle && answers.problem && answers.goal

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink p-5 text-ink-foreground shadow-[0_40px_80px_-40px_oklch(0_0_0/0.6)] sm:p-9">
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-bright/70 to-transparent" aria-hidden />
      <FinderProgress step={step} total={TOTAL_STEPS} />

      <div
        key={step}
        className={cn(
          'mt-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500',
          direction === 'forward' ? 'motion-safe:slide-in-from-right-6' : 'motion-safe:slide-in-from-left-6',
        )}
        aria-live="polite"
      >
        {!finished && (
          <>
            <h3 ref={headingRef} tabIndex={-1} className="font-display text-3xl leading-tight font-medium outline-none sm:text-4xl">
              {STEP_TITLES[step]}
            </h3>
            {step === 1 && fromCard && (
              <p className="mt-2 text-sm text-gold-bright">Já marcamos a opção ligada ao serviço que você escolheu. Confirme ou troque.</p>
            )}

            <div className="mt-6 flex flex-col gap-3">
              {step === 0 &&
                VEHICLES.map((item) => (
                  <FinderOption
                    key={item.id}
                    label={item.label}
                    hint={item.hint}
                    icon={VEHICLE_ICONS[item.id]}
                    selected={answers.vehicle === item.id}
                    onSelect={() => choose('vehicle', item.id)}
                  />
                ))}
              {step === 1 &&
                PROBLEMS.map((item) => (
                  <FinderOption
                    key={item.id}
                    label={item.label}
                    icon={PROBLEM_ICONS[item.id]}
                    selected={answers.problem === item.id}
                    onSelect={() => choose('problem', item.id)}
                  />
                ))}
              {step === 2 &&
                GOALS.map((item) => (
                  <FinderOption
                    key={item.id}
                    label={item.label}
                    hint={item.hint}
                    icon={GOAL_ICONS[item.id]}
                    selected={answers.goal === item.id}
                    onSelect={() => choose('goal', item.id)}
                  />
                ))}
            </div>

            {step > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-ink-foreground/65 transition-colors hover:text-gold-bright focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:outline-none"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Voltar
              </button>
            )}
          </>
        )}

        {finished && complete && <Result answers={answers as Required<Answers>} headingRef={headingRef} onRestart={restart} />}
      </div>
    </div>
  )
}

function Result({
  answers,
  headingRef,
  onRestart,
}: {
  answers: Required<Answers>
  headingRef: React.RefObject<HTMLHeadingElement | null>
  onRestart: () => void
}) {
  const problem = PROBLEMS.find((item) => item.id === answers.problem)!
  const vehicle = VEHICLES.find((item) => item.id === answers.vehicle)!
  const goal = GOALS.find((item) => item.id === answers.goal)!
  const service = getService(problem.service)
  const recommendation = RECOMMENDATIONS[answers.problem]

  return (
    <div>
      <p className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold-bright uppercase">Sugestão preliminar</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-3xl leading-[1.12] font-medium text-balance outline-none sm:text-[2.35rem]">
        {recommendation.headline}
      </h3>

      <ul className="mt-5 flex flex-wrap gap-2 text-xs" aria-label="Resumo das suas respostas">
        {[vehicle.label, problem.label, goal.label].map((chip) => (
          <li key={chip} className="rounded-full border border-white/15 px-3 py-1.5 text-ink-foreground/80">
            {chip}
          </li>
        ))}
      </ul>

      <p className="mt-6 leading-relaxed text-ink-foreground/75">{recommendation.reason}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink-foreground/55">{VEHICLE_NOTES[answers.vehicle]}</p>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold-bright uppercase">{service.name}</p>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-foreground/80">
          {service.items.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="size-1.5 rotate-45 bg-gold-bright" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        {recommendation.next && <p className="mt-4 border-t border-white/10 pt-3 text-sm text-ink-foreground/60">{recommendation.next}</p>}
      </div>

      <WhatsAppButtonLink
        size="lg"
        className="mt-7 w-full"
        message={buildFinderMessage(answers)}
      >
        <MessageCircle className="size-5" aria-hidden />
        Conversar sobre meu carro
      </WhatsAppButtonLink>

      <button
        type="button"
        onClick={onRestart}
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-ink-foreground/65 transition-colors hover:text-gold-bright focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:outline-none"
      >
        <RotateCcw className="size-4" aria-hidden />
        Refazer perguntas
      </button>

      <p className="mt-4 text-xs leading-relaxed text-ink-foreground/45">
        Sugestão inicial, não é um diagnóstico. A indicação definitiva depende da avaliação do veículo.
      </p>
    </div>
  )
}
