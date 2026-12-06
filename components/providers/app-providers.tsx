'use client'

import { PwaProvider } from './pwa-provider'
import { QuoteProvider } from './quote-provider'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <PwaProvider>
      <QuoteProvider>{children}</QuoteProvider>
    </PwaProvider>
  )
}
