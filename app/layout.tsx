import type { CSSProperties } from 'react'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { BRAND } from '@/lib/config'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

const demoSuffix = BRAND.isDemo ? ' (demonstração)' : ''
const description = BRAND.isDemo
  ? 'Projeto demonstrativo de estética automotiva: lavagem, polimento, proteção e cuidado interno. Marca fictícia e fotografias ilustrativas.'
  : 'Estética automotiva: lavagem, polimento, proteção e cuidado interno para valorizar e preservar seu veículo.'

type BrandStyles = CSSProperties & {
  '--brand-gold-light': string
  '--brand-gold-fill-light': string
  '--brand-gold-bright-light': string
  '--brand-gold-dark': string
  '--brand-gold-fill-dark': string
  '--brand-gold-bright-dark': string
}

const brandStyles: BrandStyles = {
  '--brand-gold-light': BRAND.colors.light.gold,
  '--brand-gold-fill-light': BRAND.colors.light.fill,
  '--brand-gold-bright-light': BRAND.colors.light.bright,
  '--brand-gold-dark': BRAND.colors.dark.gold,
  '--brand-gold-fill-dark': BRAND.colors.dark.fill,
  '--brand-gold-bright-dark': BRAND.colors.dark.bright,
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${BRAND.name} | Estética automotiva${demoSuffix}`,
    template: `%s | ${BRAND.name}`,
  },
  description,
  keywords: [
    'estética automotiva',
    'lavagem detalhada',
    'polimento técnico',
    'vitrificação',
    'higienização interna',
    'detailing',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: BRAND.name,
    title: `${BRAND.name} | Estética automotiva${demoSuffix}`,
    description,
    images: [
      {
        url: '/images/detailing-hero-studio.webp',
        width: 1920,
        height: 1280,
        alt: 'Carro esportivo preto em destaque em uma oficina automotiva iluminada (fotografia ilustrativa)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name}${demoSuffix}`,
    description,
    images: ['/images/detailing-hero-studio.webp'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#f8f5ee',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${BRAND.name} (demonstração)`,
  description,
  inLanguage: 'pt-BR',
}

// Define o tema antes da pintura para evitar flash. O padrão é o modo claro.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${cormorant.variable}`}
      style={brandStyles}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {process.env.NODE_ENV === 'production'}
      </body>
    </html>
  )
}
