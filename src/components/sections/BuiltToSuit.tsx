import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { CheckCircle2 } from 'lucide-react'

export function BuiltToSuit() {
  const { ref, isInView } = useInView()

  const features = [
    'Estudos de viabilidade técnica e financeira',
    'Customização total da planta arquitetônica',
    'Garantia de entrega no prazo (Track record 100%)',
    'Contratos atípicos de longo prazo',
    'Estruturação de funding próprio',
  ]

  return (
    <section
      className="py-24 bg-white relative overflow-hidden border-y border-border/50"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="space-y-8">
            <div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
                Soluções Corporativas
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Built <span className="text-primary">to Suit</span>
              </h2>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                Desenvolvemos instalações sob medida para a operação da sua empresa. Absorvemos a
                complexidade imobiliária para que você foque no seu core business, transformando
                Capex em Opex com máxima eficiência.
              </p>
            </div>

            <ul className="space-y-5">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1 bg-primary/10 rounded-full p-1 shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium text-lg leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://img.usecurling.com/p/800/800?q=logistics%20warehouse%20modern"
                alt="Built to suit operations"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Accent box */}
            <div className="absolute -right-8 -bottom-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
