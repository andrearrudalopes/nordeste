import type { Metadata } from 'next'
import { PaintCalculator } from '@/components/calculator/paint-calculator'
import { Icon } from '@/components/icon'
import { PageContainer } from '@/components/shared/ui'

export const metadata: Metadata = {
  title: 'Calculadora de Tinta',
  description: 'Calcule a litragem e a quantidade de latas de tinta para o seu projeto.',
}

export default function CalculatorPage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-space-xs">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-secondary-fixed px-2.5 py-1 text-label-sm text-on-secondary-fixed">
          <Icon name="tune" className="text-[16px]" />
          Simulador Técnico Inteligente
        </span>
        <h1 className="text-headline-lg-mobile tracking-tight text-on-surface md:text-headline-lg">
          Calculadora de Tintas e Rendimento
        </h1>
        <p className="max-w-2xl text-body-md leading-relaxed text-on-surface-variant">
          Evite desperdício ou falta de produto. Saiba exatamente a litragem e quantidade de latas necessárias para o seu projeto.
        </p>
      </div>
      <PaintCalculator />
    </PageContainer>
  )
}
