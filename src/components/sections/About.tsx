import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { businessAreas } from '@/lib/data'
import { Building2, Leaf, Zap } from 'lucide-react'

export function About() {
  const { ref, isInView } = useInView()
  const icons = [
    <Building2 className="w-5 h-5" />,
    <Zap className="w-5 h-5" />,
    <Leaf className="w-5 h-5" />,
  ]

  return (
    <section
      id="quem-somos"
      className="py-12 md:py-16 bg-background relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-stretch">
          <div className={cn('space-y-5 order-1 lg:order-1 opacity-0', isInView && 'animate-fade-in-left')}>
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
              Quem Somos
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight text-foreground">
              Visão patrimonial com <span className="text-primary">execução empresarial</span>
            </h2>

            <div className="space-y-3 text-muted-foreground text-base font-light leading-relaxed">
              <p>
                A Maxxima Empreendimentos investe, desenvolve e administra ativos de longo prazo nos
                segmentos imobiliário, energético e agropecuário.
              </p>
              <p>
                Com gestão próxima, decisões ágeis e capacidade técnica, o grupo atua em projetos
                que combinam patrimônio, produtividade e visão de futuro.
              </p>
            </div>

            <div className="pt-1 grid gap-2">
              {businessAreas.map((area, idx) => (
                <div
                  key={area.title}
                  className="bg-muted/30 px-4 py-3 rounded-xl border border-border/50 flex gap-3 hover:shadow-sm transition-shadow"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {icons[idx]}
                  </div>
                  <div>
                    <p className="text-base font-heading font-bold text-foreground">
                      {area.title}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={cn('relative order-2 lg:order-2 min-h-[280px] opacity-0', isInView && 'animate-fade-in-right')} style={{ animationDelay: '150ms' }}>
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-lg border border-border/50">
              <img
                src="/quem-somos.jpg"
                alt="Equipe Maxxima em escritório corporativo"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
