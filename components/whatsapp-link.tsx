'use client'

import type { ComponentProps, MouseEvent, MouseEventHandler } from 'react'
import { ButtonLink } from '@/components/button-link'
import { whatsappLinkProps } from '@/lib/whatsapp'

type WhatsAppLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel'> & {
  message: string
}

type WhatsAppButtonLinkProps = Omit<ComponentProps<typeof ButtonLink>, 'href' | 'target' | 'rel'> & {
  message: string
}

function getLinkProps(message: string, onClick?: MouseEventHandler<HTMLAnchorElement>) {
  const props = whatsappLinkProps(message)
  return {
    ...props,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      props.onClick?.(event)
      onClick?.(event)
    },
  }
}

export function WhatsAppLink({ message, onClick, ...props }: WhatsAppLinkProps) {
  return <a {...props} {...getLinkProps(message, onClick)} />
}

export function WhatsAppButtonLink({ message, onClick, ...props }: WhatsAppButtonLinkProps) {
  return <ButtonLink {...props} {...getLinkProps(message, onClick)} />
}
