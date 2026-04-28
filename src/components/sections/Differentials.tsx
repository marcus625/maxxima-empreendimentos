import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { ShieldCheck, Clock, GitBranch } from 'lucide-react'

export function Differentials() {
  const { ref, isInView } = useInView()

  const differentials = [
    {
      title: 'Solidez',
      description:
        'Capital próprio robusto e relacionamentos duradouros com as principais instituições financeiras, mitigando riscos de funding.',
      icon: <ShieldCheck className="w-10 h-10" />,
    },
    {
      title: 'Execução',
      description:
        'Equipe de engenharia in-house e gestão ágil, garantindo que cronogramas e orçamentos sejam rigorosamente cumpridos.',
      icon: <Clock className="w-10 h-10" />,
    },
    {
      title: 'Diversificação',
      description:
        'Portfólio inteligentemente distribuído entre setores resilientes, protegendo o capital de flutuações macroeconômicas locais.',
      icon: <GitBranch className="w-10 h-10" />,
    },
  ]

  return (
    <section
      id="diferenciais"
      className="py-24 bg-muted/30 relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className={cn('text-center mb-16 opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Nossos <span className="text-gradient">Diferenciais</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            A tríade que baseia todas as nossas decisões de investimento e operação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentials.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                'bg-white border border-border/50 p-10 rounded-[2rem] hover:-translate-y-2 transition-all duration-300 opacity-0 group hover:shadow-xl',
                isInView && 'animate-fade-in-up',
              )}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <div className="text-primary group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
