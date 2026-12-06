import { cn } from '@/lib/utils'

export function Icon({ name, className, filled }: { name: string; className?: string; filled?: boolean }) {
  return (
    <span aria-hidden="true" className={cn('icon select-none', filled && 'icon-filled', className)}>
      {name}
    </span>
  )
}
