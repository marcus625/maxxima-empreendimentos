import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { builtToSuitSteps } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export function BuiltToSuit() {
  const { ref, isInView } = useInView()

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="built-to-suit"
      className="py-16 md:py-20 bg-white relative overflow-hidden border-y border-border/50"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-stretch">
          <div className={cn('space-y-5 opacity-0', isInView && 'animate-fade-in-left')}>
            <div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
                Soluções Corporativas
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 text-foreground leading-tight">
                O imóvel certo para a <span className="text-primary">operação certa.</span>
              </h2>
              <div className="space-y-3 text-muted-foreground text-base font-light leading-relaxed">
                <p>
                  A Maxxima desenvolve projetos Built to Suit para empresas que precisam de uma
                  estrutura sob medida, com gestão técnica, acompanhamento próximo, qualidade
                  construtiva e foco no prazo.
                </p>
                <p>
                  Nesse modelo, a empresa ocupa um imóvel desenhado para sua operação, enquanto a
                  Maxxima conduz o processo de desenvolvimento, engenharia e implantação.
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {builtToSuitSteps.map((step) => (
                <li
                  key={step.title}
                  className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/20 p-4"
                >
                  <div className="mt-1 bg-primary/10 rounded-full p-1 shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <span className="text-foreground font-semibold text-sm leading-relaxed">
                      {step.title}
                    </span>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-1">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-7 shadow-md"
            >
              Tenho uma demanda Built to Suit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className={cn('relative flex opacity-0', isInView && 'animate-fade-in-right')} style={{ animationDelay: '150ms' }}>
            <div className="w-full min-h-[320px] lg:min-h-0 rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="/solucoes-corporativas.jpg"
                alt="Empreendimento Built to Suit da Maxxima"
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
