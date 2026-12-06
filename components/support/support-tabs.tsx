'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Icon } from '@/components/icon'
import { cn } from '@/lib/utils'
import { PainterGuide } from './painter-guide'
import { SupportPanel } from './support-panel'

type Tab = 'guia' | 'atendimento'

export function SupportTabs() {
  const params = useSearchParams()
  const router = useRouter()
  const tab: Tab = params.get('tab') === 'atendimento' ? 'atendimento' : 'guia'

  const switchTab = (next: Tab) => {
    router.replace(next === 'guia' ? '/suporte' : '/suporte?tab=atendimento', { scroll: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 -mx-gutter-mobile bg-surface/95 px-gutter-mobile pb-space-sm pt-space-xs shadow-[0_4px_16px_-4px_rgba(18,52,90,0.06)] backdrop-blur-md md:mx-0 md:rounded-b-xl md:px-0 md:shadow-none">
        <div className="grid grid-cols-2 rounded-xl bg-surface-container-high p-1 text-center md:max-w-md" role="tablist">
          <TabButton active={tab === 'guia'} onClick={() => switchTab('guia')} icon="menu_book" controls="panel-guia">
            Guia Prático
          </TabButton>
          <TabButton active={tab === 'atendimento'} onClick={() => switchTab('atendimento')} icon="support_agent" controls="panel-suporte">
            <span className="relative">
              Atendimento
              <span className="ml-0.5 inline-block h-2 w-2 animate-pulse rounded-full bg-tertiary align-top" />
            </span>
          </TabButton>
        </div>
      </div>

      <div id={tab === 'guia' ? 'panel-guia' : 'panel-suporte'} role="tabpanel">
        {tab === 'guia' ? (
          <PainterGuide
            onGoSupport={
              <button
                type="button"
                onClick={() => switchTab('atendimento')}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-surface-container-lowest text-label-lg text-primary transition-transform active:scale-[0.98]"
              >
                Ir para Atendimento Nordestes
                <Icon name="arrow_forward" className="text-[20px]" />
              </button>
            }
          />
        ) : (
          <SupportPanel />
        )}
      </div>
    </>
  )
}

function TabButton({
  active,
  onClick,
  icon,
  controls,
  children,
}: {
  active: boolean
  onClick: () => void
  icon: string
  controls: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={controls}
      onClick={onClick}
      className={cn(
        'flex items-center justify-center gap-1.5 rounded-lg px-space-sm py-2.5 text-label-md transition-all',
        active ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface',
      )}
    >
      <Icon name={icon} className="text-[18px]" />
      {children}
    </button>
  )
}
