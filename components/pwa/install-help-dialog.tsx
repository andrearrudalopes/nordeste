'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@/components/icon'
import { usePwa } from '@/components/providers/pwa-provider'

const STEPS = {
  ios: [
    { icon: 'ios_share', text: 'Toque no botão Compartilhar na barra do Safari.' },
    { icon: 'add_box', text: 'Role e escolha "Adicionar à Tela de Início".' },
    { icon: 'check_circle', text: 'Confirme em "Adicionar". O ícone Nordestes aparecerá na sua tela.' },
  ],
  android: [
    { icon: 'more_vert', text: 'Toque no menu (três pontos) do Chrome.' },
    { icon: 'install_mobile', text: 'Escolha "Instalar app" ou "Adicionar à tela inicial".' },
    { icon: 'check_circle', text: 'Confirme. O app abre em tela cheia e funciona offline.' },
  ],
  desktop: [
    { icon: 'open_in_new', text: 'Abra o site em uma aba própria do Chrome ou Edge.' },
    { icon: 'install_desktop', text: 'Clique no ícone de instalar na barra de endereço.' },
    { icon: 'check_circle', text: 'Confirme em "Instalar" para usar como aplicativo.' },
  ],
}

export function InstallHelpDialog() {
  const { helpOpen, closeHelp, platform } = usePwa()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!helpOpen) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeHelp()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [helpOpen, closeHelp])

  if (!helpOpen) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Fechar"
        tabIndex={-1}
        className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={closeHelp}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="install-title"
        className="relative flex w-full max-w-md flex-col gap-space-md rounded-t-3xl bg-surface-container-lowest p-space-lg pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-raised animate-in slide-in-from-bottom-8 sm:rounded-3xl sm:pb-space-lg"
      >
        <div className="flex items-start justify-between gap-space-sm">
          <div className="flex items-center gap-3">
            <img src="/icons/icon-192.png" alt="" className="h-12 w-12 rounded-xl shadow-sm" />
            <div className="flex flex-col">
              <h2 id="install-title" className="text-headline-md text-on-surface">
                Instalar Nordestes Tintas
              </h2>
              <p className="text-body-sm text-on-surface-variant">Acesso rápido e uso offline na obra</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeHelp}
            aria-label="Fechar instruções"
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <ol className="flex flex-col gap-2">
          {STEPS[platform].map((step, i) => (
            <li key={step.icon} className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-fixed text-label-md text-on-primary-fixed">
                {i + 1}
              </span>
              <Icon name={step.icon} className="text-[20px] text-primary" />
              <span className="text-body-md text-on-surface">{step.text}</span>
            </li>
          ))}
        </ol>

        <p className="rounded-xl bg-tip p-3 text-body-sm text-on-surface-variant">
          <strong className="text-on-tip">Dica:</strong> se estiver vendo esta página dentro de outro app ou
          pré-visualização, abra o link diretamente no navegador do celular para liberar a instalação.
        </p>
      </div>
    </div>
  )
}
