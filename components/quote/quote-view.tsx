'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/icon'
import { useQuote } from '@/components/providers/quote-provider'
import { ProductThumb } from '@/components/shared/product-card'
import { PRODUCT_MAP } from '@/lib/data'
import { formatBRL, openWhatsApp } from '@/lib/format'
import { cn } from '@/lib/utils'

const DELIVERY = [
  { id: 'entrega', icon: 'local_shipping', label: 'Entrega Expressa', desc: 'Mesmo dia para pedidos até 13h' },
  { id: 'retirada', icon: 'storefront', label: 'Retirar na Loja', desc: 'Separado em até 1 hora' },
] as const

const PAYMENT = [
  { id: 'pix', label: 'PIX à vista' },
  { id: 'cartao', label: 'Cartão em até 10x' },
  { id: 'dinheiro', label: 'Dinheiro na entrega' },
] as const

export function QuoteView() {
  const { items, total, count, setQty, remove, clear } = useQuote()
  const [delivery, setDelivery] = useState<(typeof DELIVERY)[number]['id']>('entrega')
  const [payment, setPayment] = useState<(typeof PAYMENT)[number]['id']>('pix')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (!items.length) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface-container-lowest p-space-xl text-center shadow-card">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-fixed text-primary">
          <Icon name="shopping_cart" className="text-[32px]" />
        </span>
        <h2 className="text-headline-md text-on-surface">Seu orçamento está vazio</h2>
        <p className="max-w-sm text-body-md text-on-surface-variant">
          Adicione produtos do catálogo ou use a calculadora para gerar a lista ideal para sua obra.
        </p>
        <div className="mt-2 flex w-full max-w-sm flex-col gap-2 sm:flex-row">
          <Link href="/catalogo" className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-label-lg text-on-primary">
            <Icon name="format_paint" className="text-[20px]" />
            Ver catálogo
          </Link>
          <Link
            href="/calculadora"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-surface-container-high text-label-lg text-primary"
          >
            <Icon name="calculate" className="text-[20px]" />
            Calculadora
          </Link>
        </div>
      </div>
    )
  }

  const send = () => {
    if (name.trim().length < 2) return setError('Informe seu nome para o atendimento.')
    if (delivery === 'entrega' && address.trim().length < 5) return setError('Informe o endereço ou bairro para entrega.')
    setError(null)
    const lines = items
      .map((i) => {
        const p = PRODUCT_MAP[i.id]
        return `• ${i.qty}x ${p.name} — ${formatBRL(p.price * i.qty)}`
      })
      .join('\n')
    const d = DELIVERY.find((x) => x.id === delivery)!
    const pay = PAYMENT.find((x) => x.id === payment)!
    openWhatsApp(
      `Olá, Nordestes Tintas! Gostaria de fechar este orçamento:\n\n${lines}\n\n` +
        `*Total estimado:* ${formatBRL(total)}\n*Cliente:* ${name.trim()}\n*Recebimento:* ${d.label}` +
        (delivery === 'entrega' ? ` — ${address.trim()}` : '') +
        `\n*Pagamento:* ${pay.label}\n\nPoderia confirmar a disponibilidade?`,
    )
  }

  return (
    <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
      <section aria-labelledby="items-title" className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
        <div className="flex items-center justify-between">
          <h2 id="items-title" className="text-headline-md text-on-surface">
            Itens ({count})
          </h2>
          <button type="button" onClick={clear} className="flex items-center gap-1 text-label-md text-error">
            <Icon name="delete_sweep" className="text-[18px]" />
            Limpar
          </button>
        </div>
        <ul className="flex flex-col gap-2">
          {items.map((item) => {
            const p = PRODUCT_MAP[item.id]
            return (
              <li key={item.id} className="flex items-center gap-3 rounded-xl bg-surface-container-low p-2.5">
                <ProductThumb product={p} className="h-16 w-16 shrink-0 rounded-lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="line-clamp-2 text-label-md text-on-surface">{p.name}</span>
                  <span className="text-body-sm text-on-surface-variant">{formatBRL(p.price)} / un.</span>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Diminuir quantidade de ${p.name}`}
                        onClick={() => setQty(item.id, item.qty - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-lowest text-on-surface shadow-sm active:scale-95"
                      >
                        <Icon name={item.qty === 1 ? 'delete' : 'remove'} className="text-[16px]" />
                      </button>
                      <span className="w-6 text-center text-label-lg text-on-surface" aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Aumentar quantidade de ${p.name}`}
                        onClick={() => setQty(item.id, item.qty + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-lowest text-on-surface shadow-sm active:scale-95"
                      >
                        <Icon name="add" className="text-[16px]" />
                      </button>
                    </div>
                    <span className="text-label-lg text-primary">{formatBRL(p.price * item.qty)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Remover ${p.name}`}
                  onClick={() => remove(item.id)}
                  className="hidden h-9 w-9 items-center justify-center self-start rounded-lg text-on-surface-variant hover:bg-surface-container sm:flex"
                >
                  <Icon name="close" className="text-[18px]" />
                </button>
              </li>
            )
          })}
        </ul>
        <Link href="/catalogo" className="flex h-11 items-center justify-center gap-1.5 rounded-xl text-label-lg text-primary hover:bg-surface-container-low">
          <Icon name="add" className="text-[20px]" />
          Adicionar mais produtos
        </Link>
      </section>

      <section aria-labelledby="checkout-title" className="flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-raised lg:sticky lg:top-24">
        <h2 id="checkout-title" className="text-headline-md text-on-surface">
          Finalizar com especialista
        </h2>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-label-md text-on-surface-variant">Como deseja receber?</legend>
          <div className="grid grid-cols-2 gap-2">
            {DELIVERY.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={delivery === d.id}
                onClick={() => setDelivery(d.id)}
                className={cn(
                  'flex flex-col items-start gap-1 rounded-xl p-3 text-left transition-all',
                  delivery === d.id ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface hover:bg-surface-container',
                )}
              >
                <Icon name={d.icon} className="text-[20px]" />
                <span className="text-label-md">{d.label}</span>
                <span className={cn('text-[11px]', delivery === d.id ? 'opacity-90' : 'text-on-surface-variant')}>{d.desc}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-name" className="text-label-md text-on-surface-variant">
            Seu nome
          </label>
          <input
            id="quote-name"
            value={name}
            autoComplete="name"
            maxLength={80}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Carlos Eduardo"
            className="h-12 rounded-xl bg-surface-container-low px-3 text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        {delivery === 'entrega' && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="quote-address" className="text-label-md text-on-surface-variant">
              Endereço ou bairro para entrega
            </label>
            <input
              id="quote-address"
              value={address}
              autoComplete="street-address"
              maxLength={160}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rua, número e bairro"
              className="h-12 rounded-xl bg-surface-container-low px-3 text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-payment" className="text-label-md text-on-surface-variant">
            Forma de pagamento
          </label>
          <div className="relative">
            <select
              id="quote-payment"
              value={payment}
              onChange={(e) => setPayment(e.target.value as typeof payment)}
              className="h-12 w-full appearance-none rounded-xl bg-surface-container-low px-3 pr-10 text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {PAYMENT.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <Icon name="expand_more" className="pointer-events-none absolute right-3 top-3 text-[20px] text-outline" />
          </div>
        </div>

        <div className="flex flex-col gap-1 rounded-xl bg-primary/5 p-3.5">
          <div className="flex items-center justify-between text-body-md text-on-surface-variant">
            <span>Subtotal ({count} itens)</span>
            <span>{formatBRL(total)}</span>
          </div>
          <div className="flex items-center justify-between text-body-md text-on-surface-variant">
            <span>Entrega</span>
            <span className="text-tertiary">{delivery === 'entrega' ? 'A combinar' : 'Grátis'}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-label-lg text-on-surface">Total estimado</span>
            <span className="text-metric-display text-primary">{formatBRL(total)}</span>
          </div>
        </div>

        {error && (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-error-container p-space-sm text-label-md text-on-error-container">
            <Icon name="error" className="text-[18px]" />
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={send}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-label-lg text-on-tertiary shadow-[0_4px_12px_rgba(5,150,105,0.3)] transition-all hover:bg-whatsapp-hover active:scale-[0.98]"
        >
          <Icon name="chat" className="text-[20px]" />
          Enviar Orçamento no WhatsApp
        </button>
        <p className="text-center text-[11px] text-outline">Valores sujeitos à confirmação de estoque pelo especialista.</p>
      </section>
    </div>
  )
}
