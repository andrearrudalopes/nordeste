'use client'

import { useState } from 'react'
import { Icon } from '@/components/icon'
import { FaqList } from '@/components/shared/faq-list'
import { STORE } from '@/lib/data'
import { maskPhone, openWhatsApp, whatsappUrl } from '@/lib/format'

const TYPES = [
  { value: 'cor', label: 'Escolha de cor & Simulação' },
  { value: 'rendimento', label: 'Rendimento de obra & Metragem' },
  { value: 'problemas', label: 'Problemas na pintura (bolhas, mofo, descascando)' },
  { value: 'pedido', label: 'Pedido comercial ou Grandes lotes' },
]

const inputClass =
  'h-12 w-full rounded-xl bg-surface-container-low pl-10 pr-space-md text-body-md text-on-surface transition-all placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary'

export function SupportPanel() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [type, setType] = useState('')
  const [desc, setDesc] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 3) return setError('Informe seu nome completo.')
    if (phone.replace(/\D/g, '').length < 10) return setError('Informe um WhatsApp/telefone válido com DDD.')
    if (!type) return setError('Selecione o tipo de dúvida.')
    if (desc.trim().length < 10) return setError('Descreva sua dúvida com um pouco mais de detalhes.')
    setError(null)

    const typeLabel = TYPES.find((t) => t.value === type)?.label ?? type
    openWhatsApp(
      `Olá, ${STORE.specialist.split(' ')[0]}! Gostaria de um atendimento técnico.\n\n` +
        `• *Nome:* ${name.trim()}\n• *Contato:* ${phone}\n• *Assunto:* ${typeLabel}\n\n*Descrição:* ${desc.trim()}`,
    )
    setSent(true)
    setName('')
    setPhone('')
    setType('')
    setDesc('')
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <section className="grid grid-cols-1 gap-space-lg lg:grid-cols-2 lg:items-start" aria-label="Atendimento">
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
          <div className="flex items-center gap-space-md">
            <div className="relative shrink-0">
              <img
                src="/images/luana.webp"
                alt={`${STORE.specialist}, técnica de pintura`}
                className="h-16 w-16 rounded-full object-cover shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
              />
              <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-surface-container-lowest bg-tertiary" />
            </div>
            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-headline-md text-on-surface">{STORE.specialist}</h3>
                <span className="rounded-full bg-primary-fixed px-2 py-0.5 text-[10px] font-semibold text-on-primary-fixed">Técnica Nível II</span>
              </div>
              <span className="text-body-sm text-on-surface-variant">Suporte Técnico de Plantão</span>
              <div className="mt-1 flex items-center gap-1.5 text-label-sm text-tertiary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
                </span>
                Online agora para dúvidas de aplicação e cores
              </div>
            </div>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-container-low p-space-sm text-body-sm text-on-surface-variant">
            <span className="flex items-center gap-1">
              <Icon name="timer" className="text-[16px] text-tertiary" />
              Tempo médio de resposta: <strong>4 min</strong>
            </span>
            <span className="flex items-center gap-1 text-primary">
              <Icon name="thumb_up" className="text-[16px]" />
              <strong>99.4%</strong> aprovação
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md text-center shadow-card">
          <span className="text-label-sm font-bold uppercase tracking-wider text-tertiary">Atendimento Direto &amp; Rápido</span>
          <h3 className="text-headline-lg-mobile text-on-surface">Precisa de Ajuda Imediata?</h3>
          <p className="text-body-md text-on-surface-variant">
            Tire fotos da sua parede com imperfeições ou envie sua lista de medidas para um orçamento instantâneo com nossos especialistas.
          </p>
          <a
            href={whatsappUrl('Olá, gostaria de tirar dúvidas técnicas sobre pintura na Nordestes Tintas!')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-space-md py-3 text-label-lg text-on-tertiary shadow-[0_4px_12px_rgba(5,150,105,0.3)] transition-all hover:bg-whatsapp-hover active:scale-[0.98]"
          >
            <Icon name="chat" />
            Falar com Consultor no WhatsApp
          </a>
          <span className="text-[11px] text-outline">Atendimento em tempo real de {STORE.hours}</span>
        </div>

        <div className="hidden lg:block">
          <FaqList />
        </div>
      </div>

      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
          <div className="flex items-center gap-space-xs text-primary">
            <Icon name="assignment" className="text-[22px]" />
            <h3 className="text-headline-md text-on-surface">Formulário de Atendimento Técnico</h3>
          </div>
          <p className="text-body-sm text-on-surface-variant">
            Se preferir um parecer técnico detalhado ou cotação formal para sua obra, preencha os dados abaixo:
          </p>
          <form className="flex flex-col gap-space-md" onSubmit={submit} noValidate>
            <Field id="input-name" label="Seu Nome Completo" icon="person">
              <input
                id="input-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Carlos Eduardo Silveira"
                maxLength={80}
                className={inputClass}
              />
            </Field>
            <Field id="input-phone" label="WhatsApp / Telefone" icon="call">
              <input
                id="input-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
                placeholder="(00) 00000-0000"
                className={inputClass}
              />
            </Field>
            <Field id="select-type" label="Tipo de Dúvida / Projeto" icon="category">
              <select id="select-type" value={type} onChange={(e) => setType(e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                <option value="" disabled>
                  Selecione uma categoria...
                </option>
                {TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
              <Icon name="expand_more" className="pointer-events-none absolute right-3 text-[20px] text-outline" />
            </Field>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md font-semibold text-on-surface" htmlFor="input-desc">
                Descreva sua dúvida ou medida da obra
              </label>
              <textarea
                id="input-desc"
                rows={4}
                value={desc}
                maxLength={800}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Ex: Parede externa com reboco recente medindo 4m x 2.80m, com leve umidade..."
                className="w-full resize-none rounded-xl bg-surface-container-low p-space-md text-body-md text-on-surface transition-all placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {error && (
              <p role="alert" className="flex items-center gap-2 rounded-xl bg-error-container p-space-sm text-label-md text-on-error-container">
                <Icon name="error" className="text-[18px]" />
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-label-lg text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.98]"
            >
              <Icon name="send" className="text-[20px]" />
              Enviar para Suporte Especializado
            </button>
          </form>
          {sent && (
            <div role="status" className="flex items-center gap-2 rounded-xl bg-tertiary-fixed p-space-sm text-label-md text-on-tertiary-fixed">
              <Icon name="check_circle" className="text-tertiary" />
              Solicitação enviada com sucesso! {STORE.specialist.split(' ')[0]} entrará em contato em breve.
            </div>
          )}
        </div>
        <div className="lg:hidden">
          <FaqList />
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, icon, children }: { id: string; label: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-label-md font-semibold text-on-surface" htmlFor={id}>
        {label}
      </label>
      <div className="relative flex items-center">
        <Icon name={icon} className="pointer-events-none absolute left-3 z-10 text-[20px] text-outline" />
        {children}
      </div>
    </div>
  )
}
