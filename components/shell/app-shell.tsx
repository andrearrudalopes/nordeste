'use client'

import { Icon } from '@/components/icon'
import { InstallHelpDialog } from '@/components/pwa/install-help-dialog'
import { useQuote } from '@/components/providers/quote-provider'
import { cn } from '@/lib/utils'
import { AppHeader } from './app-header'
import { BottomNav, SideNav } from './app-nav'

function Toast() {
  const { toast } = useQuote()
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex justify-center transition-all duration-300 lg:bottom-8 lg:left-72',
        toast ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
      )}
    >
      <div className="flex max-w-sm items-center gap-2.5 rounded-xl bg-inverse-surface px-4 py-3 text-inverse-on-surface shadow-lg">
        <Icon name="check_circle" filled className="text-[20px] text-tertiary-fixed" />
        <span className="text-label-md">{toast}</span>
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <SideNav />
      <AppHeader />
      <main className="relative flex w-full flex-1 flex-col pb-28 pt-[calc(4rem+env(safe-area-inset-top))] lg:pb-space-xl lg:pl-72">
        {children}
      </main>
      <BottomNav />
      <Toast />
      <InstallHelpDialog />
    </div>
  )
}
