import { useInView } from '@/hooks/use-in-view'
import { useCounter } from '@/hooks/use-counter'

function MetricItem({
  value,
  label,
  suffix = '',
  prefix = '',
  start,
}: {
  value: number
  label: string
  suffix?: string
  prefix?: string
  start: boolean
}) {
  const count = useCounter(value, 2500, start)

  return (
    <div className="flex flex-col items-center justify-center p-8 border border-border/50 bg-card rounded-lg relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
      <span className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2 flex items-center">
        {prefix}
        {count.toLocaleString('pt-BR')}
        {suffix}
      </span>
      <span className="text-sm text-muted-foreground uppercase tracking-widest text-center">
        {label}
      </span>
    </div>
  )
}

export function Metrics() {
  const { ref, isInView } = useInView()

  return (
    <section className="py-20 bg-muted/30" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricItem
            start={isInView}
            value={25}
            prefix="R$ "
            suffix=" bi"
            label="Ativos sob Gestão"
          />
          <MetricItem start={isInView} value={15} suffix=" anos" label="Tempo de Mercado" />
          <MetricItem start={isInView} value={500} suffix="K m²" label="Área Entregue" />
          <MetricItem start={isInView} value={100} suffix="%" label="Entregas no Prazo" />
        </div>
      </div>
    </section>
  )
}
