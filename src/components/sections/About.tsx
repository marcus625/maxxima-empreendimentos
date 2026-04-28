import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function About() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="quem-somos"
      className="py-24 md:py-32 bg-background relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-2 gap-16 items-center opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="space-y-8">
            <h2 className="font-heading text-4xl md:text-5xl font-bold">
              Construindo <span className="text-gradient">Legado</span> <br /> desde 2009.
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed">
              <p>
                A Maxxima Empreendimentos nasceu com a vocação de transformar o capital em ativos
                reais tangíveis, seguros e rentáveis. Com mais de uma década de mercado,
                estabelecemos um padrão ouro na execução de projetos complexos.
              </p>
              <p>
                Nossa gestão é pautada por rigor técnico, governança corporativa transparente e
                visão de longo prazo. Isso nos permite alocar recursos de forma inteligente em
                setores vitais para o desenvolvimento econômico.
              </p>
            </div>

            <div className="pt-6 border-t border-border flex gap-8">
              <div>
                <p className="text-3xl font-heading font-bold text-foreground">R$ 1.2B</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Equity Proprietary
                </p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Setores de Atuação
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden relative z-10">
              <img
                src="https://img.usecurling.com/p/600/800?q=corporate%20office&color=black"
                alt="Corporate Office"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 border border-primary/30 z-0 hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
