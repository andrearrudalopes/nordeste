import type { Metadata } from 'next'
import { Icon } from '@/components/icon'
import { QuoteView } from '@/components/quote/quote-view'
import { PageContainer } from '@/components/shared/ui'

export const metadata: Metadata = {
  title: 'Meu Orçamento',
  description: 'Revise os itens do seu orçamento e finalize com um especialista pelo WhatsApp.',
}

export default function QuotePage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-space-xs">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-secondary-fixed px-2.5 py-1 text-label-sm text-on-secondary-fixed">
          <Icon name="receipt_long" className="text-[16px]" />
          Orçamento salvo neste aparelho
        </span>
        <h1 className="text-headline-lg-mobile tracking-tight text-on-surface md:text-headline-lg">Meu Orçamento</h1>
      </div>
      <QuoteView />
    </PageContainer>
  )
}
