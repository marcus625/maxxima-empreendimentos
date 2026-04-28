import { useInView } from '@/hooks/use-in-view'
import { useCounter } from '@/hooks/use-counter'
import { cn } from '@/lib/utils'

function MetricItem({
  value,
  label,
  suffix = '',
  prefix = '',
  start,
  delay = 0,
}: {
  value: number
  label: string
  suffix?: string
  prefix?: string
  start: boolean
  delay?: number
}) {
  const count = useCounter(value, 2000, start)

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8 bg-white rounded-[2rem] shadow-sm border border-border/40 opacity-0 transform translate-y-8 transition-all duration-700 hover:shadow-lg',
        start && 'opacity-100 translate-y-0',
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2 flex items-center">
        {prefix}
        {count.toLocaleString('pt-BR')}
        {suffix}
      </span>
      <span className="text-sm text-muted-foreground uppercase tracking-widest text-center font-semibold">
        {label}
      </span>
    </div>
  )
}

export function Metrics() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="py-24 bg-muted/50 relative -mt-10 rounded-t-[3rem] z-20"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <MetricItem
            start={isInView}
            value={2.5}
            prefix="R$ "
            suffix=" bi"
            label="Em Ativos"
            delay={100}
          />
          <MetricItem start={isInView} value={15} suffix=" anos" label="De Mercado" delay={200} />
          <MetricItem start={isInView} value={500} suffix="K m²" label="Entregues" delay={300} />
          <MetricItem start={isInView} value={100} suffix="%" label="No Prazo" delay={400} />
        </div>
      </div>
    </section>
  )
}
