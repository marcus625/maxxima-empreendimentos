import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { differentials } from '@/lib/data'
import { BriefcaseBusiness, Clock, GitBranch, ShieldCheck, Wrench } from 'lucide-react'

export function Differentials() {
  const { ref, isInView } = useInView()
  const icons = [
    <Clock className="w-6 h-6" />,
    <ShieldCheck className="w-6 h-6" />,
    <Wrench className="w-6 h-6" />,
    <GitBranch className="w-6 h-6" />,
    <BriefcaseBusiness className="w-6 h-6" />,
  ]

  return (
    <section
      id="diferenciais"
      className="py-14 md:py-20 bg-white relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div
          className={cn('text-center mb-8 md:mb-10 opacity-0', isInView && 'animate-fade-in-up')}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight">
            O que diferencia a Maxxima na
            <br />
            <span className="text-primary">estruturação de ativos.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentials.map((item, idx) => (
            <div
              key={item.title}
              className={cn(
                'bg-white border border-border/50 p-5 rounded-2xl hover:-translate-y-1 transition-all duration-300 opacity-0 group hover:shadow-xl',
                isInView && 'animate-fade-in-up',
              )}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <div className="text-primary group-hover:text-white transition-colors">
                  {icons[idx]}
                </div>
              </div>
              <h3 className="font-heading text-lg font-bold mb-3 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
