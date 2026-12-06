import { Icon } from '@/components/icon'
import { TipCallout } from '@/components/shared/ui'
import { cn } from '@/lib/utils'

function PhaseCard({
  n,
  tag,
  tagClass,
  title,
  children,
}: {
  n: number
  tag: string
  tagClass: string
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-fixed text-label-md font-bold text-on-primary-fixed">
            {n}
          </span>
          <span className="text-label-md uppercase tracking-wide text-primary">Fase {n}</span>
        </div>
        <span className={cn('rounded-full px-2.5 py-1 text-label-sm', tagClass)}>{tag}</span>
      </div>
      <h3 className="text-headline-md text-on-surface">{title}</h3>
      {children}
    </article>
  )
}

function Bullet({ icon, color, title, children }: { icon: string; color: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Icon name={icon} className={cn('mt-0.5 text-[18px]', color)} />
      <span>
        <strong className="font-semibold text-on-surface">{title}</strong> {children}
      </span>
    </li>
  )
}

export function PainterGuide({ onGoSupport }: { onGoSupport: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-space-lg" aria-label="Guia prático">
      <div className="flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card md:flex-row md:items-center md:gap-space-lg md:p-space-lg">
        <div className="flex flex-col gap-space-sm md:flex-1">
          <div className="flex items-center gap-space-xs text-primary">
            <Icon name="verified" />
            <span className="text-label-sm uppercase tracking-wider">Manual Exclusivo</span>
          </div>
          <h2 className="text-headline-lg-mobile text-on-surface md:text-headline-lg">Como Pintar Como um Profissional</h2>
          <p className="text-body-md text-on-surface-variant">
            5 etapas minuciosas testadas pelos nossos técnicos para garantir cobertura perfeita, economia e acabamento de revista.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-space-xs pt-space-xs md:w-80">
          {[
            { v: '5', l: 'Fases Claras', c: 'text-primary' },
            { v: '0%', l: 'Desperdício', c: 'text-tertiary' },
            { v: '7d', l: 'Cura Plena', c: 'text-secondary' },
          ].map((m) => (
            <div key={m.l} className="flex flex-col items-center rounded-xl bg-surface-container-low p-space-sm text-center">
              <span className={cn('text-[22px] font-extrabold leading-tight', m.c)}>{m.v}</span>
              <span className="text-label-sm text-on-surface-variant">{m.l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
        <PhaseCard n={1} tag="Fundação Essencial" tagClass="bg-secondary-fixed text-on-secondary-fixed" title="Preparação Impecável da Superfície">
          <div className="relative h-36 w-full overflow-hidden rounded-xl bg-surface-container-high md:h-44">
            <img src="/images/guia-preparacao.webp" alt="Pintor lixando e nivelando uma parede interna" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute bottom-2 left-2 rounded-md bg-on-surface/80 px-2.5 py-1 text-[11px] font-semibold text-surface backdrop-blur-md">
              90% do sucesso está na base
            </div>
          </div>
          <ul className="flex flex-col gap-2.5 pt-1 text-body-md text-on-surface-variant">
            <Bullet icon="check_circle" color="text-primary" title="Lixamento correto:">
              Use lixa nº 150/180 para alisar ondulações e nº 220 para acabamento fino.
            </Bullet>
            <Bullet icon="check_circle" color="text-primary" title="Higienização completa:">
              Remova qualquer poeira com pano úmido em água limpa antes de abrir as tintas.
            </Bullet>
            <Bullet icon="check_circle" color="text-primary" title="Trincas e Selador:">
              Vede imperfeições com massa corrida (ou acrílica em exteriores) e finalize com 1 demão de selador.
            </Bullet>
          </ul>
          <TipCallout>Paredes novas de reboco exigem 28 dias de cura natural antes de receberem o selador para evitar eflorescência.</TipCallout>
        </PhaseCard>

        <PhaseCard n={2} tag="Estética & Durabilidade" tagClass="bg-surface-container-high text-on-surface-variant" title="Escolha Certa do Acabamento">
          <div className="grid grid-cols-1 gap-2.5 pt-1">
            {[
              { icon: 'blur_on', box: 'bg-surface-container-highest text-secondary', t: 'Fosco Aveludado', d: 'Disfarça pequenas imperfeições da parede com elegância sóbria. Ideal para salas e tetos.' },
              { icon: 'auto_awesome', box: 'bg-primary-fixed-dim text-on-primary-fixed', t: 'Acetinado (Toque de Seda)', d: 'Sofisticação equilibrada e alta lavabilidade. O mais indicado para quartos infantis e corredores.' },
              { icon: 'water_drop', box: 'bg-tertiary-fixed text-on-tertiary-fixed', t: 'Semibrilho', d: 'Película impermeável e ultra-resistente à umidade e gordura. Perfeito para cozinhas e lavabos.' },
            ].map((f) => (
              <div key={f.t} className="flex items-start gap-3 rounded-xl bg-surface-container-low p-space-sm">
                <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', f.box)}>
                  <Icon name={f.icon} />
                </span>
                <div className="min-w-0">
                  <span className="block text-label-md text-on-surface">{f.t}</span>
                  <p className="text-body-sm text-on-surface-variant">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </PhaseCard>

        <PhaseCard n={3} tag="Rendimento Máximo" tagClass="bg-tertiary-fixed text-on-tertiary-fixed" title="Cálculo e Rendimento sem Desperdício">
          <div className="h-36 w-full overflow-hidden rounded-xl bg-surface-container-high md:h-44">
            <img src="/images/guia-rendimento.webp" alt="Bandeja com tinta azul, rolo, fitas e dosador graduado" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <ul className="flex flex-col gap-2 pt-1 text-body-md text-on-surface-variant">
            <Bullet icon="science" color="text-tertiary" title="Diluição com dosador graduado:">
              Siga rigidamente os 10% a 20% indicados na embalagem para não quebrar a resina.
            </Bullet>
            <Bullet icon="roller_shades" color="text-tertiary" title="Escorredor de rolo:">
              Deslize o rolo 3 vezes na rampa da bandeja para carregar tinta uniformemente sem respingos.
            </Bullet>
            <Bullet icon="straighten" color="text-tertiary" title="Fita crepe automotiva:">
              Pressione a borda com espátula para garantir recortes retos sem vazamento nos rodapés.
            </Bullet>
          </ul>
        </PhaseCard>

        <PhaseCard n={4} tag="Saúde & Proteção" tagClass="bg-surface-container-high text-on-surface-variant" title="Ventilação e Segurança no Local">
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              { icon: 'masks', t: 'Máscara PFF2', d: 'Imprescindível no lixamento de massa corrida.' },
              { icon: 'visibility', t: 'Óculos de Proteção', d: 'Bloqueia respingos ao pintar tetos e cantos altos.' },
            ].map((s) => (
              <div key={s.t} className="flex flex-col gap-1 rounded-xl bg-surface-container-low p-space-sm">
                <Icon name={s.icon} className="text-secondary" />
                <span className="text-label-md text-on-surface">{s.t}</span>
                <p className="text-body-sm text-on-surface-variant">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-surface-container-low p-space-sm">
            <Icon name="air" className="text-[28px] text-primary" />
            <div className="min-w-0">
              <span className="block text-label-md text-on-surface">Circulação Contínua de Ar</span>
              <p className="text-body-sm text-on-surface-variant">
                Mantenha janelas opostas abertas para acelerar a secagem e dissipar odores residuais rapidamente.
              </p>
            </div>
          </div>
        </PhaseCard>

        <PhaseCard n={5} tag="Secagem Perfeita" tagClass="bg-secondary-fixed text-on-secondary-fixed" title="Quantidade de Demãos e Cura da Tinta">
          <div className="flex items-center gap-4 rounded-xl bg-surface-container-low p-space-md">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <path className="text-surface-container-highest" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5" />
                <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeLinecap="round" strokeWidth="3.5" />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-[16px] font-extrabold leading-none text-primary">4h</span>
                <span className="text-[9px] font-semibold text-on-surface-variant">demão</span>
              </div>
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="text-label-md font-semibold text-on-surface">Respeite o Tempo de Repintura</span>
              <p className="text-body-sm text-on-surface-variant">Normalmente de 2 a 3 demãos cruzadas são suficientes para cobertura total.</p>
            </div>
          </div>
          <TipCallout>
            A <strong>cura total</strong> ocorre em <strong>7 dias</strong>. Não esfregue panos molhados ou produtos químicos nas paredes antes deste período.
          </TipCallout>
        </PhaseCard>

        <div className="flex flex-col justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary-container to-primary p-space-md text-on-primary shadow-md">
          <div className="flex items-center gap-2">
            <Icon name="contact_support" />
            <span className="text-headline-md">Ficou com alguma dúvida técnica?</span>
          </div>
          <p className="text-body-md text-on-primary-container">
            Nossa equipe de consultores pode calcular sua metragem exata ou recomendar o primer ideal para sua parede.
          </p>
          {onGoSupport}
        </div>
      </div>
    </section>
  )
}
