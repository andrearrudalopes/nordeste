'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { usePwa } from '@/components/providers/pwa-provider'

export function InstallBanner() {
  const { isInstalled, install } = usePwa()
  const [dismissed, setDismissed] = useState(false)
  if (isInstalled || dismissed) return null

  return (
    <div className="flex items-center justify-between gap-space-sm bg-primary-fixed px-gutter-mobile py-2.5 text-on-primary-fixed shadow-sm md:px-margin lg:hidden">
      <div className="flex min-w-0 items-center gap-2">
        <Icon name="cloud_download" filled className="text-[20px] text-primary" />
        <p className="text-label-sm">
          Instale o app para consultar tintas e rendimento{' '}
          <span className="font-bold underline decoration-primary/40">offline na obra</span>
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          aria-label="Fechar banner"
          onClick={() => setDismissed(true)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-on-primary-fixed/70 transition-colors hover:text-on-primary-fixed"
        >
          <Icon name="close" className="text-[18px]" />
        </button>
        <button
          type="button"
          onClick={install}
          className="h-8 rounded-full bg-primary px-3 text-[11px] font-semibold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-95"
        >
          Instalar
        </button>
      </div>
    </div>
  )
}
