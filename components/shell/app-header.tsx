'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/icon'
import { InstallButton } from '@/components/pwa/install-button'
import { usePwa } from '@/components/providers/pwa-provider'
import { useQuote } from '@/components/providers/quote-provider'
import { subtitleFor } from './nav-items'

export function StatusBadge() {
  const { isOnline } = usePwa()
  return isOnline ? (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-tertiary-fixed px-1.5 py-0.5 text-[10px] font-semibold text-on-tertiary-fixed">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
      Online
    </span>
  ) : (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-container-highest px-1.5 py-0.5 text-[10px] font-semibold text-on-surface-variant">
      <Icon name="cloud_off" className="text-[12px]" />
      Offline
    </span>
  )
}

export function AppHeader() {
  const pathname = usePathname()
  const { count } = useQuote()

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface/90 pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:left-72">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-space-sm px-gutter-mobile md:px-margin">
        <Link href="/" className="flex min-w-0 items-center gap-space-sm lg:hidden">
          <img src="/icons/logo-64.png" alt="Logo Nordestes Tintas e Acessórios" className="h-8 w-8 shrink-0 rounded-lg" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-label-lg tracking-tight text-on-surface">Nordestes Tintas</span>
            <div className="flex min-w-0 items-center gap-1">
              <span className="truncate text-body-sm text-on-surface-variant">{subtitleFor(pathname)}</span>
              <StatusBadge />
            </div>
          </div>
        </Link>
        <div className="hidden min-w-0 flex-col lg:flex">
          <span className="text-label-sm uppercase tracking-wider text-primary">Nordestes Tintas</span>
          <span className="truncate text-headline-md text-on-surface">{subtitleFor(pathname)}</span>
        </div>

        <div className="flex shrink-0 items-center gap-space-xs">
          <Link
            href="/catalogo?buscar=1"
            aria-label="Buscar no catálogo"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-primary"
          >
            <Icon name="search" className="text-[22px]" />
          </Link>
          <Link
            href="/orcamento"
            aria-label={`Meu orçamento, ${count} ${count === 1 ? 'item' : 'itens'}`}
            className="relative flex min-h-11 min-w-11 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-primary"
          >
            <Icon name="shopping_cart" className="text-[22px]" />
            {count > 0 && (
              <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-tertiary px-1 text-[10px] font-bold text-on-tertiary">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>
          <InstallButton className="lg:hidden" />
          <Link
            href="/suporte?tab=atendimento"
            aria-label="Falar com a especialista"
            className="hidden min-h-11 min-w-11 items-center justify-center rounded-full p-1 sm:flex"
          >
            <img
              src="/images/luana.webp"
              alt=""
              className="h-8 w-8 rounded-full object-cover shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
            />
          </Link>
        </div>
      </div>
    </header>
  )
}
