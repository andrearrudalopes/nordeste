import Link from 'next/link'
import { Icon } from '@/components/icon'
import { ProductCard } from '@/components/shared/product-card'
import { SectionHeading } from '@/components/shared/ui'
import { CATEGORIES, PRODUCTS, STORE } from '@/lib/data'
import { whatsappUrl } from '@/lib/format'

export function HomeHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary-container to-secondary p-3.5 text-on-primary shadow-md md:p-space-lg">
      <div className="relative z-10 flex flex-col gap-1.5 md:max-w-2xl md:gap-space-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-on-primary backdrop-blur-md">
            <Icon name="storefront" className="text-[14px] text-tertiary-fixed" />
            Loja Física &amp; Suporte Técnico Especializado
          </span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-tertiary-fixed">
            <span className="h-2 w-2 animate-ping rounded-full bg-tertiary-fixed" />
            Balcão Ativo
          </span>
        </div>
        <h1 className="text-headline-lg-mobile leading-tight text-on-primary text-balance md:text-headline-xl">
          Tudo para sua pintura e reforma em um só lugar
        </h1>
        <p className="text-body-md text-on-primary/90 md:text-body-lg">
          Especialistas prontos para te ajudar na cubicagem, combinação de cores e ferramentas certas.
        </p>
        <div className="grid grid-cols-3 gap-2 border-t border-on-primary/15 pt-2 md:max-w-md">
          {[
            { label: 'Catálogo', value: '+3.500', accent: false },
            { label: 'Atendimento', value: '100% Pro', accent: false },
            { label: 'Entrega', value: 'Express', accent: true },
          ].map((m) => (
            <div key={m.label} className="flex flex-col">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-primary/70">{m.label}</span>
              <span className={`text-headline-md font-extrabold ${m.accent ? 'text-tertiary-fixed' : 'text-on-primary'}`}>
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HomeCategories() {
  return (
    <div className="-mx-gutter-mobile flex flex-col gap-space-sm md:mx-0">
      <div className="px-gutter-mobile md:px-0">
        <SectionHeading
          title="Categorias em Alta"
          action={
            <Link href="/catalogo" className="flex items-center gap-0.5 text-label-sm text-primary">
              Ver todas
              <Icon name="chevron_right" className="text-[16px]" />
            </Link>
          }
        />
      </div>
      <div className="flex items-start gap-3 overflow-x-auto px-gutter-mobile pb-2 pt-1 scrollbar-none md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`/catalogo?categoria=${c.id}`}
            className="group flex w-24 shrink-0 flex-col items-center gap-2 text-center transition-all active:scale-95 md:w-auto"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container-lowest text-primary shadow-sm transition-all group-hover:bg-primary-fixed md:h-20 md:w-20">
              <Icon name={c.icon} className="text-[30px]" />
            </span>
            <span className="flex flex-col">
              <span className="text-label-md leading-tight text-on-surface">{c.name}</span>
              <span className="text-[10px] text-on-surface-variant">{c.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

const QUICK = [
  {
    href: '/calculadora',
    icon: 'calculate',
    iconClass: 'bg-primary-fixed text-primary',
    title: 'Calculadora',
    desc: 'Estime litros, latas e evite desperdícios na obra',
    tag: 'Mais usado',
  },
  {
    href: '/ajuda',
    icon: 'troubleshoot',
    iconClass: 'bg-secondary-fixed text-secondary',
    title: 'Central de Soluções',
    desc: 'Tinta descascando ou manchas? Resolva aqui',
  },
  {
    href: '/suporte',
    icon: 'menu_book',
    iconClass: 'bg-surface-container-high text-on-surface-variant',
    title: 'Guia do Pintor',
    desc: 'Lixamento, selagem e demãos como profissional',
    note: 'Passo a passo',
  },
]

export function QuickAccess() {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionHeading title="Acesso Rápido" action={<span className="text-label-sm text-primary">Soluções Rápidas</span>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {QUICK.map((q) => (
          <Link
            key={q.href}
            href={q.href}
            className="group flex min-h-[145px] flex-col justify-between rounded-2xl bg-surface-container-lowest p-4 shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
          >
            <div className="flex items-start justify-between">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${q.iconClass}`}>
                <Icon name={q.icon} />
              </span>
              {q.tag ? (
                <span className="rounded-full bg-tertiary-fixed px-2 py-0.5 text-[10px] font-bold text-on-tertiary-fixed">{q.tag}</span>
              ) : q.note ? (
                <span className="text-[10px] font-bold text-outline">{q.note}</span>
              ) : (
                <Icon name="arrow_forward" className="text-[18px] text-on-surface-variant transition-transform group-hover:translate-x-0.5" />
              )}
            </div>
            <div className="mt-2">
              <h3 className="text-[15px] font-bold leading-tight text-on-surface transition-colors group-hover:text-primary">{q.title}</h3>
              <p className="mt-0.5 line-clamp-2 text-body-sm text-on-surface-variant">{q.desc}</p>
            </div>
          </Link>
        ))}
        <a
          href={whatsappUrl('Olá, gostaria de tirar uma dúvida técnica sobre tintas!')}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[145px] flex-col justify-between rounded-2xl bg-tertiary p-4 text-on-tertiary shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-on-tertiary/20">
              <Icon name="forum" />
            </span>
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-tertiary-fixed" />
          </div>
          <div className="mt-2">
            <h3 className="text-[15px] font-bold leading-tight">Falar no Whats</h3>
            <p className="mt-0.5 line-clamp-2 text-body-sm text-on-tertiary/85">
              {STORE.specialist.split(' ')[0]} - Especialista em Cores &amp; Rendimento
            </p>
          </div>
        </a>
      </div>
    </div>
  )
}

export function FeaturedProducts() {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionHeading
        title="Produtos em Destaque"
        action={
          <Link href="/catalogo" className="flex items-center gap-0.5 text-label-sm text-primary">
            Ver catálogo
            <Icon name="chevron_right" className="text-[16px]" />
          </Link>
        }
      />
      <p className="-mt-1.5 px-0.5 text-body-sm text-on-surface-variant">Pronta entrega para residência e obra</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.filter((p) => p.featured).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

export function ProTip() {
  return (
    <div className="flex items-start gap-3 rounded-xl border-l-4 border-primary bg-surface-container-low p-3.5 shadow-sm">
      <Icon name="verified" className="mt-0.5 text-[22px] text-primary" />
      <div className="flex flex-col">
        <span className="text-label-md font-bold text-on-surface">Dica do Pintor Profissional Nordestes</span>
        <p className="mt-0.5 text-body-sm text-on-surface-variant">
          Antes da primeira demão em reboco novo, aplique sempre o Selador Acrílico para economizar até 30% da tinta de acabamento.
        </p>
      </div>
    </div>
  )
}

export function SupportBanner() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-surface-container-highest p-4 shadow-sm md:flex-row md:items-center md:gap-space-lg md:p-space-lg">
      <div className="flex items-center gap-3 md:flex-1">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm">
          <Icon name="support_agent" className="text-[28px]" />
        </span>
        <div className="flex flex-col">
          <h3 className="text-headline-md font-bold leading-tight text-on-surface">Consultoria de Cores &amp; Superfície</h3>
          <p className="text-body-sm text-on-surface-variant">Dúvidas na escolha do acabamento ou umidade? Fale com a equipe técnica.</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 py-1 text-center text-[11px] font-semibold md:flex-1">
        {[
          { icon: 'photo_camera', text: '1. Envie foto', c: 'text-primary' },
          { icon: 'analytics', text: '2. Avaliamos', c: 'text-primary' },
          { icon: 'task_alt', text: '3. Solução certa', c: 'text-tertiary' },
        ].map((s) => (
          <div key={s.text} className="flex flex-col items-center gap-1 rounded-lg bg-surface-container-lowest p-2">
            <Icon name={s.icon} className={`text-[18px] ${s.c}`} />
            <span>{s.text}</span>
          </div>
        ))}
      </div>
      <a
        href={whatsappUrl('Olá, preciso de ajuda para escolher a tinta ideal')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 items-center justify-center gap-2 rounded-xl bg-tertiary px-4 text-label-md font-bold text-on-tertiary shadow-sm transition-all active:scale-[0.98] md:shrink-0"
      >
        <Icon name="chat" className="text-[20px]" />
        Iniciar Atendimento em 3 Cliques
      </a>
    </div>
  )
}

export function FooterBadges() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 pb-4 pt-2 text-center">
      <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-semibold text-outline">
        <span className="flex items-center gap-1">
          <Icon name="local_shipping" className="text-[16px] text-tertiary" />
          Entrega Rápida
        </span>
        <span className="flex items-center gap-1">
          <Icon name="credit_card" className="text-[16px] text-primary" />
          10x sem juros
        </span>
        <span className="flex items-center gap-1">
          <Icon name="security" className="text-[16px] text-secondary" />
          Garantia Nordestes
        </span>
      </div>
      <p className="text-[11px] text-outline">Nordestes Tintas e Acessórios • Sua obra em boas mãos</p>
    </div>
  )
}
