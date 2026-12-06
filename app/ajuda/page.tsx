import type { Metadata } from 'next'
import { SolutionsCenter } from '@/components/help/solutions-center'
import { Icon } from '@/components/icon'
import { FaqList } from '@/components/shared/faq-list'
import { PageContainer } from '@/components/shared/ui'

export const metadata: Metadata = {
  title: 'Central de Soluções',
  description: 'Diagnóstico de problemas na pintura: bolhas, mofo, descascamento, salitre e fissuras.',
}

export default function HelpPage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-space-xs">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-secondary-fixed px-2.5 py-1 text-label-sm text-on-secondary-fixed">
          <Icon name="troubleshoot" className="text-[16px]" />
          Diagnóstico Técnico
        </span>
        <h1 className="text-headline-lg-mobile tracking-tight text-on-surface md:text-headline-lg">Central de Soluções</h1>
        <p className="max-w-2xl text-body-md leading-relaxed text-on-surface-variant">
          Tinta descascando, bolhas ou manchas? Encontre a causa, o passo a passo da correção e os produtos certos.
        </p>
      </div>
      <SolutionsCenter />
      <FaqList />
    </PageContainer>
  )
}
