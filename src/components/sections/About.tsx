import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function About() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="quem-somos"
      className="pt-24 pb-32 md:pt-32 md:pb-40 bg-background relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="space-y-8 order-1 lg:order-1">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
              Quem Somos
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight text-foreground">
              Construindo <span className="text-primary">Legado</span> <br /> desde 2009.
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

            <div className="pt-8 flex flex-col sm:flex-row gap-6">
              <div className="bg-muted/30 p-6 rounded-2xl border border-border/50 flex-1 hover:shadow-sm transition-shadow">
                <p className="text-4xl font-heading font-bold text-foreground mb-2">R$ 1.2B</p>
                <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">
                  Equity Proprietary
                </p>
              </div>
              <div className="bg-muted/30 p-6 rounded-2xl border border-border/50 flex-1 hover:shadow-sm transition-shadow">
                <p className="text-4xl font-heading font-bold text-foreground mb-2">3</p>
                <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">
                  Setores de Atuação
                </p>
              </div>
            </div>
          </div>

          <div className="relative order-2 lg:order-2">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg border border-border/50 relative z-10">
              <img
                src="https://img.usecurling.com/p/600/800?q=team%20office%20professional%20light"
                alt="Corporate Office"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
