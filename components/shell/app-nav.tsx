'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/icon'
import { InstallButton } from '@/components/pwa/install-button'
import { usePwa } from '@/components/providers/pwa-provider'
import { useQuote } from '@/components/providers/quote-provider'
import { formatBRL, whatsappUrl } from '@/lib/format'
import { cn } from '@/lib/utils'
import { StatusBadge } from './app-header'
import { NAV_ITEMS, isActive } from './nav-items'

export function BottomNav() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 bg-surface-container-lowest/95 pb-safe shadow-nav backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-space-xs">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 transition-colors',
                active ? 'text-primary-container' : 'text-on-surface-variant hover:text-primary',
              )}
            >
              <span
                className={cn(
                  'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                  active && 'bg-primary-fixed',
                )}
              >
                <Icon name={item.icon} filled={active} className="text-[22px]" />
              </span>
              <span className="text-center text-label-sm leading-none tracking-tight">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export function SideNav() {
  const pathname = usePathname()
  const { count, total } = useQuote()
  const { isInstalled } = usePwa()

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 flex-col gap-space-lg bg-surface-container-lowest p-space-lg shadow-[4px_0_20px_-2px_rgba(18,52,90,0.06)] lg:flex">
      <Link href="/" className="flex items-center gap-3">
        <img src="/icons/logo-64.png" alt="Logo Nordestes Tintas e Acessórios" className="h-11 w-11 rounded-xl" />
        <div className="flex flex-col">
          <span className="text-headline-md leading-tight text-on-surface">Nordestes Tintas</span>
          <div className="flex items-center gap-1.5">
            <span className="text-body-sm text-on-surface-variant">e Acessórios</span>
            <StatusBadge />
          </div>
        </div>
      </Link>

      <nav aria-label="Navegação principal" className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex h-12 items-center gap-3 rounded-xl px-3 text-label-lg transition-colors',
                active
                  ? 'bg-primary-fixed text-on-primary-fixed'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface',
              )}
            >
              <Icon name={item.icon} filled={active} className={cn('text-[22px]', active && 'text-primary')} />
              {item.subtitle === 'Calculadora' ? 'Calculadora de Tinta' : item.subtitle}
            </Link>
          )
        })}
        <Link
          href="/orcamento"
          aria-current={pathname.startsWith('/orcamento') ? 'page' : undefined}
          className={cn(
            'flex h-12 items-center gap-3 rounded-xl px-3 text-label-lg transition-colors',
            pathname.startsWith('/orcamento')
              ? 'bg-primary-fixed text-on-primary-fixed'
              : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface',
          )}
        >
          <Icon name="shopping_cart" className="text-[22px]" />
          <span className="flex-1">Meu Orçamento</span>
          {count > 0 && (
            <span className="rounded-full bg-tertiary px-2 py-0.5 text-label-sm text-on-tertiary">{count}</span>
          )}
        </Link>
      </nav>

      {count > 0 && (
        <div className="rounded-xl bg-surface-container-low p-3">
          <span className="text-label-sm uppercase text-on-surface-variant">Total do orçamento</span>
          <p className="text-headline-md text-on-surface">{formatBRL(total)}</p>
        </div>
      )}

      <div className="mt-auto flex flex-col gap-3">
        {!isInstalled && (
          <div className="flex flex-col gap-3 rounded-2xl bg-primary-fixed p-space-md text-on-primary-fixed">
            <div className="flex items-start gap-2">
              <Icon name="cloud_download" filled className="text-[22px] text-primary" />
              <p className="text-body-sm">
                Instale o app para consultar tintas e rendimento <strong>offline na obra</strong>.
              </p>
            </div>
            <InstallButton variant="block" />
          </div>
        )}
        <a
          href={whatsappUrl('Olá, gostaria de tirar uma dúvida técnica sobre tintas!')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-tertiary text-label-lg text-on-tertiary transition-colors hover:bg-tertiary-container"
        >
          <Icon name="forum" className="text-[20px]" />
          Falar no WhatsApp
        </a>
      </div>
    </aside>
  )
}
