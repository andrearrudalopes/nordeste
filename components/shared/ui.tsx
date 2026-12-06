import { Icon } from '@/components/icon'
import { cn } from '@/lib/utils'

export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto flex w-full max-w-6xl flex-col gap-space-lg px-gutter-mobile py-space-md md:px-margin md:py-space-lg', className)}>
      {children}
    </div>
  )
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-card', className)}>
      {children}
    </div>
  )
}

export function TipCallout({ title = 'Dica Técnica Nordestes', children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mt-1 flex items-start gap-2.5 rounded-xl bg-tip p-3 text-on-surface">
      <Icon name="lightbulb" className="mt-0.5 text-[20px] text-tip-accent" />
      <div className="flex flex-col">
        <span className="text-label-md text-on-tip">{title}</span>
        <p className="mt-0.5 text-body-sm text-on-surface-variant">{children}</p>
      </div>
    </div>
  )
}

export function SectionHeading({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-0.5">
      <h2 className="text-headline-md font-bold tracking-tight text-on-surface">{title}</h2>
      {action}
    </div>
  )
}
