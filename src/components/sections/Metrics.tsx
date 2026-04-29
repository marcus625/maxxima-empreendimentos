import { useEffect, useState } from 'react'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { impactMetrics } from '@/lib/data'

function useCountUp(target: number, duration: number, isActive: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return
    const startTime = performance.now()
    let rafId: number

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setCount(Math.round(eased * target))
      if (progress < 1) rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isActive, target, duration])

  return count
}

function parseMetric(value: string): { num: number | null; rest: string } {
  const m = value.match(/^(\d+)(.*)$/)
  if (m) return { num: parseInt(m[1]), rest: m[2] }
  return { num: null, rest: value }
}

function MetricCard({
  metric,
  isInView,
  delay,
}: {
  metric: { value: string; label: string }
  isInView: boolean
  delay: number
}) {
  const { num, rest } = parseMetric(metric.value)
  const count = useCountUp(num ?? 0, 1800, isInView)

  return (
    <div
      className={cn(
        'flex flex-col items-start gap-3 p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 opacity-0 transform translate-y-8 transition-all duration-700 hover:bg-white/10 min-h-[118px] md:min-h-[150px]',
        isInView && 'opacity-100 translate-y-0',
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="font-heading font-bold text-primary leading-tight text-xl md:text-2xl xl:text-[1.8rem]">
        {num !== null ? `${count}${rest}` : rest}
      </span>
      <span className="text-xs md:text-sm text-white/55 font-semibold leading-relaxed">
        {metric.label}
      </span>
    </div>
  )
}

export function Metrics() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="metricas"
      className="py-14 md:py-18 bg-foreground relative -mt-4 md:-mt-6 rounded-t-[2rem] z-20"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className={cn('max-w-3xl mb-8 md:mb-10 opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white leading-tight">
            Um portfólio construído com escala, recorrência e visão de longo prazo.
          </h2>
          <p className="text-white/55 text-base font-light leading-relaxed">
            A Maxxima reúne ativos em operação, projetos em implantação e áreas estratégicas para
            desenvolvimento futuro. Um portfólio diversificado, pensado para gerar valor a partir de
            estrutura, localização, produtividade e permanência.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
          {impactMetrics.map((metric, idx) => (
            <MetricCard
              key={metric.value}
              metric={metric}
              isInView={isInView}
              delay={idx * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
