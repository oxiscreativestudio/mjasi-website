import { cn } from '@/lib/utils'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('bg-mubas-dark-blue/20 animate-pulse rounded', className)}
      {...props}
    />
  )
}

export { Skeleton }
