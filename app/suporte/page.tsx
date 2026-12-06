import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageContainer } from '@/components/shared/ui'
import { SupportTabs } from '@/components/support/support-tabs'

export const metadata: Metadata = {
  title: 'Guia & Suporte',
  description: 'Guia prático do pintor em 5 fases e atendimento técnico especializado pelo WhatsApp.',
}

export default function SupportPage() {
  return (
    <PageContainer className="pt-0 md:pt-space-sm">
      <Suspense>
        <SupportTabs />
      </Suspense>
    </PageContainer>
  )
}
