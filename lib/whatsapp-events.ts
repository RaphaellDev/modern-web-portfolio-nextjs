export const WHATSAPP_PREVIEW_EVENT = 'whatsapp:preview'

// No modo demonstração, os links do WhatsApp abrem uma prévia da mensagem em vez de sair da página.
export function openWhatsAppPreview(message: string) {
  window.dispatchEvent(new CustomEvent<string>(WHATSAPP_PREVIEW_EVENT, { detail: message }))
}
