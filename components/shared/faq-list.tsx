'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { FAQS } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FaqList() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
      <div className="flex items-center gap-space-xs text-secondary">
        <Icon name="quiz" className="text-[22px]" />
        <h2 className="text-headline-md text-on-surface">Perguntas Frequentes (FAQ)</h2>
      </div>
      <p className="text-body-sm text-on-surface-variant">Respostas rápidas para as principais questões técnicas de obra:</p>
      <div className="mt-1 flex flex-col gap-2">
        {FAQS.map((faq, i) => {
          const isOpen = open === i
          return (
            <div key={faq.q} className="overflow-hidden rounded-xl bg-surface-container-low">
              <button
                type="button"
                id={`faq-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-ans-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-12 w-full items-center justify-between p-space-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <span className="pr-2 text-label-lg text-on-surface">{faq.q}</span>
                <Icon name="expand_more" className={cn('text-on-surface-variant transition-transform', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div
                  id={`faq-ans-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="px-space-md pb-space-md text-body-md leading-relaxed text-on-surface-variant"
                >
                  {faq.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
