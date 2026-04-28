import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { Sun, Leaf } from 'lucide-react'

export function EnergyAgro() {
  const { ref, isInView } = useInView()

  return (
    <section className="py-24 bg-muted/20" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="container max-w-6xl">
        <div className={cn('text-center mb-16 opacity-0', isInView && 'animate-fade-in-up')}>
          <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
            Ativos Reais
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Sustentabilidade & <span className="text-primary">Produtividade</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Energia Section */}
          <div
            className={cn(
              'bg-white rounded-[2rem] overflow-hidden shadow-sm border border-border/50 hover:shadow-xl transition-all duration-500 group opacity-0 flex flex-col',
              isInView && 'animate-fade-in-up',
            )}
            style={{ animationDelay: '100ms' }}
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <img
                src="https://img.usecurling.com/p/800/500?q=solar%20panels%20clean"
                alt="Energia Solar"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-sm">
                <Sun className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="p-8 md:p-10 flex flex-col flex-1">
              <h3 className="font-heading text-3xl font-bold mb-4">Energia Renovável</h3>
              <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed flex-1">
                Investimentos estratégicos em matrizes energéticas limpas. Modelagem financeira
                robusta garantindo contratos de longo prazo e alta previsibilidade de caixa.
              </p>
              <div className="flex items-end gap-3 pt-6 border-t border-border/50">
                <p className="text-5xl font-heading font-bold text-foreground">
                  150<span className="text-2xl text-primary">MWp</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase font-semibold pb-1.5 tracking-wider">
                  Foco Operacional
                </p>
              </div>
            </div>
          </div>

          {/* Agropecuária Section */}
          <div
            className={cn(
              'bg-white rounded-[2rem] overflow-hidden shadow-sm border border-border/50 hover:shadow-xl transition-all duration-500 group opacity-0 flex flex-col',
              isInView && 'animate-fade-in-up',
            )}
            style={{ animationDelay: '200ms' }}
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <img
                src="https://img.usecurling.com/p/800/500?q=agriculture%20farm%20green"
                alt="Agropecuária"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-sm">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="p-8 md:p-10 flex flex-col flex-1">
              <h3 className="font-heading text-3xl font-bold mb-4">Agropecuária</h3>
              <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed flex-1">
                Integração de tecnologia de ponta na gestão de terras produtivas. Foco na
                valorização fundiária combinada com rentabilidade operacional safra a safra.
              </p>
              <div className="flex items-end gap-3 pt-6 border-t border-border/50">
                <p className="text-5xl font-heading font-bold text-foreground">
                  50K<span className="text-2xl text-green-600">ha</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase font-semibold pb-1.5 tracking-wider">
                  Terras Geridas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
