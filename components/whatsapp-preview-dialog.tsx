'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { DEMO_MODE } from '@/lib/config'
import { WHATSAPP_PREVIEW_EVENT } from '@/lib/whatsapp-events'

export function WhatsAppPreviewDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [message, setMessage] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    if (!DEMO_MODE) return

    const showPreview = (event: Event) => {
      setMessage((event as CustomEvent<string>).detail)
      setCopyStatus('')
    }

    window.addEventListener(WHATSAPP_PREVIEW_EVENT, showPreview)
    return () => window.removeEventListener(WHATSAPP_PREVIEW_EVENT, showPreview)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (message && !dialog.open) dialog.showModal()
    if (!message && dialog.open) dialog.close()
  }, [message])

  if (!DEMO_MODE) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="whatsapp-preview-title"
      onClose={() => {
        setMessage('')
        setCopyStatus('')
      }}
      className="w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-6 border-b border-border p-5 sm:p-6">
        <div>
          <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-gold uppercase">Modo demonstrativo</p>
          <h2 id="whatsapp-preview-title" className="mt-2 font-display text-2xl font-medium">
            Prévia da mensagem
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Fechar prévia"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <div className="p-5 sm:p-6">
        <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed font-sans">
          {message}
        </pre>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Na versão de uma empresa real, o botão abrirá diretamente o WhatsApp dela.
        </p>
        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-11 rounded-md border border-border px-5 text-sm font-semibold transition-colors hover:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message)
                setCopyStatus('Mensagem copiada.')
              } catch {
                setCopyStatus('Não foi possível copiar. Selecione e copie a mensagem manualmente.')
              }
            }}
            className="min-h-11 rounded-md bg-gold-fill px-5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-105 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            Copiar mensagem
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-xs text-muted-foreground">
          {copyStatus}
        </p>
      </div>
    </dialog>
  )
}
