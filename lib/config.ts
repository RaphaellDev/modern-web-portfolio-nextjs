/*
 * Configuração editável do site. Ao adaptar este template para uma empresa real, altere apenas este arquivo.
 *
 * Personalize BUSINESS_NAME, WHATSAPP_NUMBER_CONFIG e DEMO_MODE_CONFIG para cada empresa.
 * O número deve conter DDI e DDD; também pode ser definido por NEXT_PUBLIC_WHATSAPP_NUMBER.
 * Para uma versão comercial, configure DEMO_MODE_CONFIG como false e informe um número válido.
 */

export const BUSINESS_NAME = 'Studio Black Auto Detail'
const WHATSAPP_NUMBER_CONFIG = ''
const DEMO_MODE_CONFIG = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15 ? digits : ''
}

const configuredWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WHATSAPP_NUMBER_CONFIG
export const WHATSAPP_NUMBER = normalizePhone(configuredWhatsAppNumber)
export const DEMO_MODE = DEMO_MODE_CONFIG

if (configuredWhatsAppNumber && !WHATSAPP_NUMBER) {
  throw new Error('O número do WhatsApp precisa conter entre 10 e 15 dígitos, incluindo DDI e DDD.')
}

if (!DEMO_MODE && !WHATSAPP_NUMBER) {
  throw new Error('Configure um número válido em NEXT_PUBLIC_WHATSAPP_NUMBER antes de desativar o modo demonstração.')
}

export const BRAND: {
  name: string
  shortName: string
  mark: string
  descriptor: string
  logo: string | null
  isDemo: boolean
  colors: {
    light: { gold: string; fill: string; bright: string }
    dark: { gold: string; fill: string; bright: string }
  }
} = {
  name: BUSINESS_NAME,
  shortName: 'Studio Black',
  mark: 'SB',
  descriptor: 'Auto Detail',
  logo: null,
  isDemo: DEMO_MODE,
  colors: {
    light: {
      gold: 'oklch(0.5 0.09 72)',
      fill: 'oklch(0.79 0.115 85)',
      bright: 'oklch(0.83 0.1 88)',
    },
    dark: {
      gold: 'oklch(0.8 0.1 85)',
      fill: 'oklch(0.79 0.115 85)',
      bright: 'oklch(0.83 0.1 88)',
    },
  },
}

export const HERO_CONTENT = {
  eyebrow: 'Estética automotiva premium',
  title: 'Seu carro pode voltar a',
  titleEmphasis: 'chamar atenção.',
  description: 'Da pintura ao interior, descubra os cuidados que valorizam a aparência e ajudam a preservar seu veículo.',
  primaryAction: 'Descobrir o serviço ideal',
  secondaryAction: 'Ver transformações',
} as const

export const SITE_NAME = BUSINESS_NAME
export const IS_DEMO_CONTACT = DEMO_MODE

// Dados comerciais exibidos na seção de orçamento. Vazios na demonstração: cada item preenchido aparece automaticamente.
export const BUSINESS: {
  phone: string | null
  address: string | null
  hours: string | null
  reviewsUrl: string | null
} = {
  phone: null,
  address: null,
  hours: null,
  reviewsUrl: null,
}
