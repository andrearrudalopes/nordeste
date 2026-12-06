'use client'

import { useMemo, useState } from 'react'
import { Icon } from '@/components/icon'
import { useQuote } from '@/components/providers/quote-provider'
import { ProductThumb } from '@/components/shared/product-card'
import { PRODUCT_MAP, PROBLEMS, type Problem } from '@/lib/data'
import { formatBRL, whatsappUrl } from '@/lib/format'
import { cn } from '@/lib/utils'

const SEVERITY_STYLE: Record<Problem['severity'], string> = {
  Leve: 'bg-tertiary-fixed text-on-tertiary-fixed',
  Moderado: 'bg-secondary-fixed text-on-secondary-fixed',
  Grave: 'bg-error-container text-on-error-container',
}

export function SolutionsCenter() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string>(PROBLEMS[0].id)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PROBLEMS
    return PROBLEMS.filter((p) => `${p.title} ${p.symptom} ${p.causes.join(' ')}`.toLowerCase().includes(q))
  }, [query])

  const current = PROBLEMS.find((p) => p.id === selected)

  return (
    <div className="flex flex-col gap-space-md">
      <div className="relative flex items-center">
        <label htmlFor="problem-search" className="sr-only">
          Buscar problema
        </label>
        <Icon name="search" className="pointer-events-none absolute left-3.5 text-[22px] text-outline" />
        <input
          id="problem-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Descreva o problema: bolhas, mofo, descascando..."
          className="h-12 w-full rounded-xl bg-surface-container-lowest pl-11 pr-3 text-body-md text-on-surface shadow-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-1 gap-space-md lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
        <ul className="flex flex-col gap-2" aria-label="Problemas comuns">
          {filtered.map((p) => {
            const active = p.id === selected
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setSelected(active ? '' : p.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-2xl p-3 text-left shadow-card transition-all',
                    active ? 'bg-primary-fixed' : 'bg-surface-container-lowest hover:bg-surface-container-low',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                      active ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-primary',
                    )}
                  >
                    <Icon name={p.icon} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-label-lg text-on-surface">{p.title}</span>
                    <span className="line-clamp-1 text-body-sm text-on-surface-variant">{p.symptom}</span>
                  </span>
                  <Icon
                    name="expand_more"
                    className={cn('text-on-surface-variant transition-transform lg:-rotate-90', active && 'rotate-180 lg:rotate-0 lg:text-primary')}
                  />
                </button>
                {active && (
                  <div className="mt-2 lg:hidden">
                    <ProblemDetail problem={p} />
                  </div>
                )}
              </li>
            )
          })}
          {!filtered.length && (
            <li className="rounded-2xl bg-surface-container-lowest p-space-lg text-center text-body-md text-on-surface-variant shadow-card">
              Não encontramos esse problema. Envie uma foto para nossa equipe técnica avaliar.
            </li>
          )}
        </ul>

        <div className="hidden lg:sticky lg:top-24 lg:block">
          {current ? (
            <ProblemDetail problem={current} />
          ) : (
            <div className="rounded-2xl bg-surface-container-lowest p-space-xl text-center text-on-surface-variant shadow-card">
              Selecione um problema para ver o diagnóstico.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProblemDetail({ problem }: { problem: Problem }) {
  const { add, addMany, showToast } = useQuote()

  return (
    <article className="flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2 className="text-headline-md text-on-surface">{problem.title}</h2>
          <p className="text-body-md text-on-surface-variant">{problem.symptom}</p>
        </div>
        <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-label-sm', SEVERITY_STYLE[problem.severity])}>
          {problem.severity}
        </span>
      </div>

      <div className="flex flex-col gap-2 rounded-xl bg-surface-container-low p-3">
        <span className="flex items-center gap-1.5 text-label-md text-on-surface">
          <Icon name="troubleshoot" className="text-[18px] text-secondary" />
          Causas mais comuns
        </span>
        <ul className="flex flex-col gap-1.5">
          {problem.causes.map((c) => (
            <li key={c} className="flex items-start gap-2 text-body-md text-on-surface-variant">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-1.5 text-label-md text-on-surface">
          <Icon name="construction" className="text-[18px] text-primary" />
          Solução passo a passo
        </span>
        <ol className="flex flex-col gap-2">
          {problem.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-2.5 text-body-md text-on-surface-variant">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-label-md text-on-primary-fixed">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-1.5 text-label-md text-on-surface">
          <Icon name="handyman" className="text-[18px] text-tertiary" />
          Produtos recomendados
        </span>
        <ul className="flex flex-col gap-2">
          {problem.products.map((id) => {
            const p = PRODUCT_MAP[id]
            if (!p) return null
            return (
              <li key={id} className="flex items-center gap-3 rounded-xl bg-surface-container-low p-2">
                <ProductThumb product={p} className="h-12 w-12 shrink-0 rounded-lg" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-label-md text-on-surface">{p.name}</span>
                  <span className="text-label-md text-primary">{formatBRL(p.price)}</span>
                </div>
                <button
                  type="button"
                  aria-label={`Adicionar ${p.name} ao orçamento`}
                  onClick={() => {
                    add(p.id)
                    showToast(`${p.name} adicionado ao orçamento!`)
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-on-primary transition-transform active:scale-95"
                >
                  <Icon name="add" className="text-[18px]" />
                </button>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          onClick={() => {
            addMany(problem.products.map((id) => ({ id, qty: 1 })))
            showToast('Kit de solução adicionado ao orçamento!')
          }}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-surface-container-high text-label-lg text-primary transition-colors hover:bg-surface-container-highest"
        >
          <Icon name="add_shopping_cart" className="text-[20px]" />
          Adicionar kit completo
        </button>
      </div>

      <a
        href={whatsappUrl(`Olá! Estou com um problema de "${problem.title}" na minha parede. Posso enviar uma foto para avaliação?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-label-lg text-on-tertiary shadow-[0_4px_12px_rgba(5,150,105,0.3)] transition-all hover:bg-whatsapp-hover active:scale-[0.98]"
      >
        <Icon name="photo_camera" className="text-[20px]" />
        Enviar foto para avaliação
      </a>
    </article>
  )
}
