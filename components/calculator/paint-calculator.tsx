'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useRef, useState } from 'react'
import { Icon } from '@/components/icon'
import { useQuote } from '@/components/providers/quote-provider'
import { openWhatsApp } from '@/lib/format'
import { PAINT_LINES, SURFACES, calculatePaint, type PaintLine, type Surface } from '@/lib/paint-calc'
import { cn } from '@/lib/utils'

const WALL_LABELS: Record<number, string> = { 1: '1 parede', 2: '2 paredes', 3: '3 paredes', 4: '4 paredes (Quarto completo)' }

function clampNumber(value: string, min: number, max: number, fallback: number) {
  const n = parseFloat(value.replace(',', '.'))
  if (Number.isNaN(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

export function PaintCalculator() {
  const router = useRouter()
  const { addMany, showToast } = useQuote()
  const resultsRef = useRef<HTMLElement>(null)

  const [heightText, setHeightText] = useState('2.80')
  const [widthText, setWidthText] = useState('4.50')
  const [walls, setWalls] = useState(1)
  const [doors, setDoors] = useState(1)
  const [windows, setWindows] = useState(1)
  const [coats, setCoats] = useState(2)
  const [surface, setSurface] = useState<Surface>('repintura')
  const [line, setLine] = useState<PaintLine>('premium')

  const result = useMemo(
    () =>
      calculatePaint({
        height: clampNumber(heightText, 0.5, 10, 2.8),
        width: clampNumber(widthText, 0.5, 50, 4.5),
        walls,
        doors,
        windows,
        coats,
        surface,
        line,
      }),
    [heightText, widthText, walls, doors, windows, coats, surface, line],
  )

  const sendToWhatsApp = () => {
    openWhatsApp(
      'Olá, Especialista Nordestes Tintas!\nFiz uma simulação na Calculadora Inteligente e gostaria de fechar este orçamento:\n\n' +
        `• *Área Líquida:* ${result.netArea.toFixed(1)} m² (${coats} demãos)\n` +
        `• *Superfície:* ${result.surface.label}\n` +
        `• *Tinta Sugerida:* ${result.title}\n` +
        `• *Volume Estimado:* ${result.liters.toFixed(1)} Litros\n` +
        `• *Acessórios:* ${result.accessories.join(', ')}\n\n` +
        'Poderia confirmar a disponibilidade e o valor com entrega?',
    )
  }

  const saveToQuote = () => {
    addMany(result.quoteItems)
    showToast('Itens da simulação adicionados ao orçamento!')
    router.push('/orcamento')
  }

  return (
    <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
      <form
        className="flex flex-col gap-space-lg"
        onSubmit={(e) => {
          e.preventDefault()
          resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
      >
        <section className="flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
          <StepHeader n={1} title="Medidas do Ambiente" />
          <div className="grid grid-cols-2 gap-space-sm">
            <MeasureInput id="wall-height" label="Altura da Parede (m)" value={heightText} onChange={setHeightText} step="0.05" />
            <MeasureInput id="wall-width" label="Largura Total (m)" value={widthText} onChange={setWidthText} step="0.10" />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span id="walls-label" className="text-label-md text-on-surface-variant">
                Quantidade de Paredes Iguais
              </span>
              <span className="text-label-lg text-primary">{WALL_LABELS[walls]}</span>
            </div>
            <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-labelledby="walls-label">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={walls === n}
                  onClick={() => setWalls(n)}
                  className={cn(
                    'flex h-11 items-center justify-center rounded-xl text-label-lg transition-all',
                    walls === n ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface-container-low text-on-surface hover:bg-surface-container',
                  )}
                >
                  {n === 4 ? '4 (Quarto)' : n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-surface-container-low/70 p-3">
            <span className="flex items-center gap-1.5 text-label-md text-on-surface">
              <Icon name="sensor_door" className="text-[18px] text-secondary" />
              Descontar Vãos (Aberturas)
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Stepper label="Portas" hint="0.80 × 2.10m" value={doors} onChange={setDoors} />
              <Stepper label="Janelas" hint="1.20 × 1.00m" value={windows} onChange={setWindows} />
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
          <StepHeader n={2} title="Detalhes da Aplicação" />

          <div className="flex flex-col gap-1.5">
            <label className="text-label-md text-on-surface-variant" htmlFor="surface-type">
              Tipo de Superfície
            </label>
            <div className="relative">
              <select
                id="surface-type"
                value={surface}
                onChange={(e) => setSurface(e.target.value as Surface)}
                className="h-12 w-full appearance-none rounded-xl bg-surface-container-low px-3 pr-10 text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {SURFACES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <Icon name="expand_more" className="pointer-events-none absolute right-3 top-3 text-[20px] text-outline" />
            </div>
          </div>

          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-label-md text-on-surface-variant">Número de Demãos</legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { n: 2, title: '2 Demãos', desc: 'Padrão recomendado', icon: 'verified' },
                { n: 3, title: '3 Demãos', desc: 'Cores escuras ou troca brusca', icon: 'invert_colors' },
              ].map((c) => {
                const active = coats === c.n
                return (
                  <button
                    key={c.n}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCoats(c.n)}
                    className={cn(
                      'flex flex-col items-start gap-1 rounded-xl p-3 text-left transition-all',
                      active ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface hover:bg-surface-container',
                    )}
                  >
                    <span className="flex w-full items-center justify-between">
                      <span className="text-label-lg">{c.title}</span>
                      <Icon name={c.icon} className={cn('text-[18px]', !active && 'text-outline')} />
                    </span>
                    <span className={cn('text-[11px]', active ? 'opacity-90' : 'text-on-surface-variant')}>{c.desc}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1.5 text-label-md text-on-surface-variant">Linha da Tinta Nordestes</legend>
            {PAINT_LINES.map((l) => (
              <label key={l.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="paint-line"
                  value={l.id}
                  checked={line === l.id}
                  onChange={() => setLine(l.id)}
                  className="peer sr-only"
                />
                <div className="flex items-center justify-between rounded-xl bg-surface-container-low p-3 transition-all peer-checked:bg-primary/10 peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-3.5 w-3.5 items-center justify-center rounded-full',
                        line === l.id ? 'bg-primary' : 'bg-outline-variant',
                      )}
                    >
                      {line === l.id && <span className="h-1.5 w-1.5 rounded-full bg-on-primary" />}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-label-lg text-on-surface">{l.name}</span>
                      <span className="text-body-sm text-on-surface-variant">{l.desc}</span>
                    </span>
                  </div>
                  <span className="inline-flex rounded-full bg-surface-container-highest px-2 py-0.5 text-[10px] font-semibold text-on-surface-variant">
                    {l.yieldLabel}
                  </span>
                </div>
              </label>
            ))}
          </fieldset>

          <div className="flex items-start gap-2.5 rounded-xl bg-tip p-3">
            <Icon name="lightbulb" className="mt-0.5 text-[20px] text-tip-accent" />
            <div className="flex flex-col text-on-surface">
              <span className="text-label-md text-on-tip">Dica do Especialista Nordestes</span>
              <span className="text-body-sm text-on-surface-variant" aria-live="polite">
                {result.surface.tip}
              </span>
            </div>
          </div>
        </section>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-label-lg text-on-primary shadow-[0_4px_16px_rgba(0,77,153,0.25)] transition-all hover:bg-primary-container active:scale-[0.99] lg:hidden"
        >
          <Icon name="calculate" className="text-[22px]" />
          Calcular Rendimento e Produtos
        </button>
      </form>

      <section
        ref={resultsRef}
        aria-labelledby="results-title"
        className="flex scroll-mt-20 flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-raised lg:sticky lg:top-24"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-tertiary" />
            <h2 id="results-title" className="text-headline-md text-on-surface">
              Resultado da Simulação
            </h2>
          </div>
          <span className="rounded-full bg-secondary-container px-2 py-0.5 text-label-sm text-on-secondary-container">
            +10% margem retoque
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3" aria-live="polite">
          <Metric icon="aspect_ratio" label="Área Líquida" value={result.netArea.toFixed(1)} unit="m²" note={`Total c/ demãos: ${result.totalArea.toFixed(1)} m²`} />
          <Metric icon="format_paint" label="Litragem Estimada" value={result.liters.toFixed(1)} unit="Litros" note="Acabamento impecável" accent />
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl bg-primary/5 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-label-sm font-bold uppercase tracking-wide text-primary">Sugestão de Compra Recomendada</span>
            <Icon name="thumb_up" className="text-[20px] text-primary" />
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary">
              <Icon name="format_color_fill" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-headline-md leading-tight text-on-surface">{result.title}</span>
              <p className="mt-0.5 text-body-sm text-on-surface-variant">{result.desc}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl bg-surface-container-low p-3.5">
          <div className="flex items-center gap-2">
            <Icon name="handyman" className="text-[18px] text-tertiary" />
            <span className="text-label-md text-on-surface">Você também vai precisar de:</span>
          </div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {result.accessories.map((a) => (
              <span
                key={a}
                className={cn(
                  'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-body-sm shadow-sm',
                  a.includes('Fundo') ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container-lowest text-on-surface',
                )}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', a.includes('Fundo') ? 'bg-secondary' : 'bg-tertiary')} />
                {a}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={sendToWhatsApp}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-tertiary px-4 py-3 text-label-lg text-on-tertiary shadow-[0_4px_16px_rgba(0,90,61,0.20)] transition-all hover:bg-tertiary-container active:scale-[0.98]"
          >
            <Icon name="chat" className="text-[20px]" />
            Enviar Simulação no WhatsApp
          </button>
          <button
            type="button"
            onClick={saveToQuote}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-surface-container-high px-4 py-3 text-label-lg text-primary transition-all hover:bg-surface-container-highest active:scale-[0.98]"
          >
            <Icon name="add_shopping_cart" className="text-[20px]" />
            Adicionar Itens ao Orçamento
          </button>
        </div>
      </section>
    </div>
  )
}

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-container text-label-md text-on-primary">{n}</span>
        <h2 className="text-headline-md text-on-surface">{title}</h2>
      </div>
      <span className="text-label-sm uppercase tracking-wider text-primary">Passo {n} de 2</span>
    </div>
  )
}

function MeasureInput({
  id,
  label,
  value,
  onChange,
  step,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  step: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-label-md text-on-surface-variant" htmlFor={id}>
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min="0.5"
          max="50"
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-full rounded-xl bg-surface-container-low px-3 text-headline-md text-on-surface transition-all focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <span className="pointer-events-none absolute right-3 text-body-sm text-outline">m</span>
      </div>
    </div>
  )
}

function Stepper({ label, hint, value, onChange }: { label: string; hint: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-surface-container-lowest p-2.5">
      <div className="flex min-w-0 flex-col pr-1">
        <span className="truncate text-label-md text-on-surface">{label}</span>
        <span className="text-[10px] text-on-surface-variant">{hint}</span>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          aria-label={`Diminuir ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-on-surface transition-transform active:scale-95"
        >
          <Icon name="remove" className="text-[16px]" />
        </button>
        <span className="w-5 text-center text-label-lg text-on-surface" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Aumentar ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(20, value + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-on-surface transition-transform active:scale-95"
        >
          <Icon name="add" className="text-[16px]" />
        </button>
      </div>
    </div>
  )
}

function Metric({
  icon,
  label,
  value,
  unit,
  note,
  accent,
}: {
  icon: string
  label: string
  value: string
  unit: string
  note: string
  accent?: boolean
}) {
  return (
    <div className="flex flex-col justify-between rounded-xl bg-surface-container-low p-3">
      <div className="flex items-center gap-1.5 text-on-surface-variant">
        <Icon name={icon} className="text-[18px]" />
        <span className="text-label-sm uppercase">{label}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className={cn('text-metric-display', accent ? 'text-primary' : 'text-on-surface')}>{value}</span>
        <span className={cn('text-label-md', accent ? 'text-primary' : 'text-on-surface-variant')}>{unit}</span>
      </div>
      <span className="mt-1 truncate text-[11px] text-outline">{note}</span>
    </div>
  )
}
