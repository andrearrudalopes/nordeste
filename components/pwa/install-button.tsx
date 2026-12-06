'use client'

import { Icon } from '@/components/icon'
import { usePwa } from '@/components/providers/pwa-provider'
import { cn } from '@/lib/utils'

export function InstallButton({ variant = 'pill', className }: { variant?: 'pill' | 'block'; className?: string }) {
  const { isInstalled, install } = usePwa()
  if (isInstalled) return null

  if (variant === 'block') {
    return (
      <button
        type="button"
        onClick={install}
        className={cn(
          'flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-label-lg text-on-primary shadow-[0_4px_16px_rgba(0,77,153,0.25)] transition-all hover:bg-primary-container active:scale-[0.99]',
          className,
        )}
      >
        <Icon name="install_mobile" className="text-[20px]" />
        Instalar aplicativo
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={install}
      aria-label="Instalar aplicativo no celular"
      className={cn(
        'flex h-9 items-center gap-1.5 rounded-full bg-primary px-3 text-label-md text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-95',
        className,
      )}
    >
      <Icon name="install_mobile" className="text-[18px]" />
      <span>Instalar</span>
    </button>
  )
}
