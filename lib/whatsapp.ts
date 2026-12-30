import type { ComponentProps } from 'react'
import { DEMO_MODE, SITE_NAME, WHATSAPP_NUMBER } from '@/lib/config'
import { openWhatsAppPreview } from '@/lib/whatsapp-events'
import { GOALS, PROBLEMS, VEHICLES, getService, type GoalId, type ProblemId, type VehicleId } from '@/lib/site'

export function buildWhatsAppUrl(number: string, message: string) {
  const digits = number.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    throw new Error('O WhatsApp comercial precisa de um número internacional válido, com DDI e DDD.')
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export const MESSAGES = {
  quote: 'Olá! Gostaria de solicitar um orçamento para meu veículo.',
  schedule: 'Olá! Gostaria de agendar um atendimento de estética automotiva.',
}

export function whatsappLinkProps(message: string): Pick<
  ComponentProps<'a'>,
  'href' | 'target' | 'rel' | 'onClick'
> {
  if (DEMO_MODE) {
    return {
      href: '#whatsapp-preview',
      onClick: (event) => {
        event.preventDefault()
        openWhatsAppPreview(message)
      },
    }
  }

  return {
    href: buildWhatsAppUrl(WHATSAPP_NUMBER, message),
    target: '_blank',
    rel: 'noopener noreferrer',
  }
}

export function buildFinderMessage(input: { vehicle: VehicleId; problem: ProblemId; goal: GoalId }) {
  const vehicle = VEHICLES.find((item) => item.id === input.vehicle)!
  const problem = PROBLEMS.find((item) => item.id === input.problem)!
  const goal = GOALS.find((item) => item.id === input.goal)!
  const service = getService(problem.service)

  return [
    `Olá! Gostaria de conversar sobre meu veículo com a equipe do ${SITE_NAME}.`,
    '',
    `Veículo: ${vehicle.label}`,
    `O que mais incomoda: ${problem.label}`,
    `Serviço sugerido (preliminar): ${service.name}`,
    `Objetivo: ${goal.label}`,
    '',
    `Gostaria de ${goal.verb}. Podem me orientar?`,
  ].join('\n')
}
