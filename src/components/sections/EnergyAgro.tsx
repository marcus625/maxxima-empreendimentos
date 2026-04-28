import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function EnergyAgro() {
  const { ref, isInView } = useInView()

  return (
    <section className="bg-background relative" ref={ref as React.RefObject<HTMLDivElement>}>
      {/* Energia Section */}
      <div className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://img.usecurling.com/p/1440/600?q=solar%20panels&color=black"
            alt="Energia Solar"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container relative z-10">
          <div className={cn('max-w-2xl opacity-0', isInView && 'animate-fade-in-up')}>
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">
              Geração Limpa
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Energia Renováveis</h2>
            <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed">
              Investimentos estratégicos em matrizes energéticas limpas, principalmente
              fotovoltaica. Modelagem financeira robusta garantindo contratos PPA (Power Purchase
              Agreement) de longo prazo e alta TIR.
            </p>
            <div className="flex gap-12 border-l-2 border-primary pl-6">
              <div>
                <p className="text-3xl font-heading font-bold text-white">
                  450<span className="text-primary">MWp</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase">Pipeline Ativo</p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-white">
                  {'>'}15<span className="text-primary">%</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase">TIR Projetada</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agropecuária Section */}
      <div className="relative min-h-[60vh] flex items-center border-t border-border/50">
        <div className="absolute inset-0 z-0">
          <img
            src="https://img.usecurling.com/p/1440/600?q=agriculture%20drone&color=black"
            alt="Agropecuária"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-transparent" />
        </div>

        <div className="container relative z-10 flex justify-end">
          <div
            className={cn('max-w-2xl text-right opacity-0', isInView && 'animate-fade-in-up')}
            style={{ animationDelay: '200ms' }}
          >
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">
              Agronegócio de Precisão
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Agropecuária</h2>
            <p className="text-muted-foreground text-lg mb-8 font-light leading-relaxed">
              Integração de tecnologia de ponta na gestão de terras produtivas. Foco na valorização
              fundiária combinada com rentabilidade operacional safra a safra.
            </p>
            <div className="flex gap-12 border-r-2 border-primary pr-6 justify-end">
              <div className="text-right">
                <p className="text-3xl font-heading font-bold text-white">
                  50K<span className="text-primary">+</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase">Hectares Geridos</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-heading font-bold text-white">
                  100<span className="text-primary">%</span>
                </p>
                <p className="text-sm text-muted-foreground uppercase">ESG Compliant</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
