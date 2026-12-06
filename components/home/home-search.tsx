'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Icon } from '@/components/icon'

const POPULAR = [
  { label: 'Acrílica Fosca', query: 'Acrílica' },
  { label: 'Rolo Antigota', query: 'Rolo Antigota' },
  { label: 'Massa Corrida', query: 'Massa Corrida' },
  { label: 'Esmalte', query: 'Esmalte' },
]

export function HomeSearch() {
  const router = useRouter()
  const [query, setQuery] = useState('')

  const go = (q: string) => router.push(q.trim() ? `/catalogo?q=${encodeURIComponent(q.trim())}` : '/catalogo')

  return (
    <div className="flex flex-col gap-2">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          go(query)
        }}
        className="relative flex items-center"
      >
        <label htmlFor="home-search" className="sr-only">
          Buscar produtos
        </label>
        <Icon name="search" className="pointer-events-none absolute left-3.5 text-[22px] text-outline" />
        <input
          id="home-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="O que vai pintar hoje? Ex: Acrílica fosca, rolo..."
          className="h-12 w-full rounded-xl bg-surface-container-lowest pl-11 pr-24 text-body-md text-on-surface shadow-sm transition-all placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="absolute right-1.5 flex h-9 items-center gap-1 rounded-lg bg-surface-container-high px-3 text-label-sm text-on-surface-variant transition-all hover:bg-surface-container-highest active:scale-95"
        >
          <Icon name="tune" className="text-[16px]" />
          Buscar
        </button>
      </form>
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-semibold text-on-surface-variant scrollbar-none">
        <span className="shrink-0 text-outline">Populares:</span>
        {POPULAR.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => go(p.query)}
            className="shrink-0 rounded-full bg-surface-container px-2.5 py-1 transition-colors hover:bg-surface-container-high"
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
