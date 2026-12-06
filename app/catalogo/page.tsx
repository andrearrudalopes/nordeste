import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CatalogView } from '@/components/catalog/catalog-view'
import { PageContainer } from '@/components/shared/ui'

export const metadata: Metadata = {
  title: 'Catálogo',
  description: 'Tintas, esmaltes, impermeabilizantes, massas e acessórios com pronta entrega.',
}

export default function CatalogPage() {
  return (
    <PageContainer>
      <Suspense>
        <CatalogView />
      </Suspense>
    </PageContainer>
  )
}
