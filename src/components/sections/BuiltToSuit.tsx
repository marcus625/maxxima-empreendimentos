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
      className="py-24 bg-card border-y border-border"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-square md:aspect-video lg:aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://img.usecurling.com/p/800/800?q=logistics%20warehouse&color=black"
                alt="Built to suit operations"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent box */}
            <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-primary/10 rounded-br-3xl -z-0 hidden md:block"></div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-2 block">
                Soluções Corporativas
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                Built <span className="text-gradient">to Suit</span>
              </h2>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                Desenvolvemos instalações sob medida para a operação da sua empresa. Absorvemos a
                complexidade imobiliária para que você foque no seu core business, transformando
                Capex em Opex com máxima eficiência.
              </p>
            </div>

            <ul className="space-y-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
