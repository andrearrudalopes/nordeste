'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '@/components/icon'
import { ProductCard } from '@/components/shared/product-card'
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/lib/data'
import { cn } from '@/lib/utils'

type Sort = 'relevancia' | 'menor' | 'maior'

function normalize(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function CatalogView() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const inputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState(params.get('q') ?? '')
  const category = (params.get('categoria') as CategoryId | null) ?? null
  const [sort, setSort] = useState<Sort>('relevancia')

  useEffect(() => {
    if (params.get('buscar')) inputRef.current?.focus()
  }, [params])

  const setCategory = (id: CategoryId | null) => {
    const next = new URLSearchParams(params.toString())
    next.delete('buscar')
    if (id) next.set('categoria', id)
    else next.delete('categoria')
    router.replace(`${pathname}${next.toString() ? `?${next}` : ''}`, { scroll: false })
  }

  const results = useMemo(() => {
    const q = normalize(query.trim())
    const list = PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false
      if (!q) return true
      return normalize(`${p.name} ${p.subtitle} ${p.badge}`).includes(q)
    })
    if (sort === 'menor') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'maior') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [query, category, sort])

  return (
    <div className="flex flex-col gap-space-md">
      <div className="flex flex-col gap-space-xs">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-secondary-fixed px-2.5 py-1 text-label-sm text-on-secondary-fixed">
          <Icon name="inventory_2" className="text-[16px]" />
          Pronta entrega
        </span>
        <h1 className="text-headline-lg-mobile tracking-tight text-on-surface md:text-headline-lg">Catálogo Nordestes</h1>
        <p className="text-body-md leading-relaxed text-on-surface-variant">
          Monte seu orçamento e finalize com um especialista pelo WhatsApp.
        </p>
      </div>

      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 -mx-gutter-mobile flex flex-col gap-2 bg-surface/95 px-gutter-mobile pb-2 pt-1 backdrop-blur-md md:mx-0 md:px-0">
        <div className="flex gap-2">
          <div className="relative flex flex-1 items-center">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar produtos
            </label>
            <Icon name="search" className="pointer-events-none absolute left-3.5 text-[22px] text-outline" />
            <input
              ref={inputRef}
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar tinta, rolo, massa..."
              className="h-12 w-full rounded-xl bg-surface-container-lowest pl-11 pr-3 text-body-md text-on-surface shadow-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="relative">
            <label htmlFor="catalog-sort" className="sr-only">
              Ordenar
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-12 appearance-none rounded-xl bg-surface-container-lowest pl-3 pr-9 text-label-md text-on-surface shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="relevancia">Relevância</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
            <Icon name="expand_more" className="pointer-events-none absolute right-2.5 top-3 text-[20px] text-outline" />
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Filtrar por categoria">
          <FilterChip active={!category} onClick={() => setCategory(null)} icon="apps" label="Todos" />
          {CATEGORIES.map((c) => (
            <FilterChip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)} icon={c.icon} label={c.name} />
          ))}
        </div>
      </div>

      <p className="text-body-sm text-on-surface-variant" aria-live="polite">
        {results.length} {results.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
      </p>

      {results.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-surface-container-lowest p-space-xl text-center shadow-card">
          <Icon name="search_off" className="text-[40px] text-outline" />
          <h2 className="text-headline-md text-on-surface">Nenhum produto encontrado</h2>
          <p className="text-body-md text-on-surface-variant">Tente outro termo ou fale com nossa especialista.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCategory(null)
            }}
            className="mt-2 h-10 rounded-xl bg-primary px-4 text-label-md text-on-primary"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}

function FilterChip({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: string; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-label-md transition-colors',
        active ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high',
      )}
    >
      <Icon name={icon} className="text-[16px]" />
      {label}
    </button>
  )
}
