'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { useQuote } from '@/components/providers/quote-provider'
import type { Product } from '@/lib/data'
import { formatBRL } from '@/lib/format'
import { cn } from '@/lib/utils'

export function ProductThumb({ product, className }: { product: Product; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden bg-surface-container-low', className)}>
      {product.image ? (
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-primary">
          <Icon name={product.icon} className="text-[40px]" />
        </div>
      )}
    </div>
  )
}

export function AddToQuoteButton({ product, className }: { product: Product; className?: string }) {
  const { add, showToast } = useQuote()
  const [added, setAdded] = useState(false)

  return (
    <button
      type="button"
      onClick={() => {
        add(product.id)
        setAdded(true)
        showToast(`${product.name} adicionado ao orçamento!`)
        setTimeout(() => setAdded(false), 1800)
      }}
      className={cn(
        'flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-label-md text-on-primary shadow-sm transition-all active:scale-95',
        added ? 'bg-tertiary' : 'bg-primary hover:bg-primary-container',
        className,
      )}
    >
      <Icon name={added ? 'check' : 'add_shopping_cart'} className="text-[18px]" />
      {added ? 'Adicionado' : 'Adicionar'}
    </button>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex gap-3 rounded-2xl bg-surface-container-lowest p-3 shadow-card sm:flex-col sm:gap-0 sm:p-0">
      <div className="relative shrink-0">
        <ProductThumb product={product} className="h-28 w-28 rounded-xl sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none sm:rounded-t-2xl" />
        <span className="absolute left-1.5 top-1.5 rounded-md bg-on-surface/80 px-1.5 py-0.5 text-[10px] font-semibold text-surface backdrop-blur-md">
          {product.size}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:p-space-md">
        <span className="self-start rounded-full bg-secondary-fixed px-2 py-0.5 text-[10px] font-semibold text-on-secondary-fixed">
          {product.badge}
        </span>
        <h3 className="text-label-lg leading-tight text-on-surface text-pretty">{product.name}</h3>
        <p className="line-clamp-1 text-body-sm text-on-surface-variant">{product.subtitle}</p>
        <ul className="hidden flex-col gap-1 sm:flex">
          {product.features.map((f) => (
            <li key={f.text} className="flex items-center gap-1.5 text-body-sm text-on-surface-variant">
              <Icon name={f.icon} className="text-[16px] text-tertiary" />
              {f.text}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase text-outline">{product.priceLabel}</span>
            {product.oldPrice && (
              <span className="text-body-sm text-outline line-through">{formatBRL(product.oldPrice)}</span>
            )}
            <span className="text-headline-md font-extrabold text-primary">{formatBRL(product.price)}</span>
          </div>
          <AddToQuoteButton product={product} />
        </div>
      </div>
    </article>
  )
}
