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
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    },
    {
      title: 'Execução',
      description:
        'Equipe de engenharia in-house e gestão ágil, garantindo que cronogramas e orçamentos sejam rigorosamente cumpridos.',
      icon: <Clock className="w-10 h-10 text-primary" />,
    },
    {
      title: 'Diversificação',
      description:
        'Portfólio inteligentemente distribuído entre setores resilientes, protegendo o capital de flutuações macroeconômicas locais.',
      icon: <GitBranch className="w-10 h-10 text-primary" />,
    },
  ]

  return (
    <section
      id="diferenciais"
      className="py-24 bg-background relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div className={cn('text-center mb-16 opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-4xl font-bold mb-4">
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
                'bg-card border border-border p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300 opacity-0 group hover:shadow-elevation',
                isInView && 'animate-fade-in-up',
              )}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
