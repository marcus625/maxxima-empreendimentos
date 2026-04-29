import { clientNames } from '@/lib/data'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function Partners() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="py-14 md:py-18 bg-muted/30 border-y border-border overflow-hidden"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div className={cn('text-center mb-10 opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 text-foreground leading-tight">
            Clientes e relações institucionais
          </h2>
          <p className="text-muted-foreground text-base max-w-3xl mx-auto font-light leading-relaxed">
            Relações construídas com empresas e instituições de diferentes setores. A trajetória da
            Maxxima reúne empreendimentos desenvolvidos, locados ou operados em relação com marcas,
            instituições e empresas de atuação nacional e regional.
          </p>
        </div>

        <p className="text-center text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">
          Clientes e operações presentes no portfólio
        </p>

        <div
          className={cn(
            'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
          style={{ animationDelay: '150ms' }}
        >
          {clientNames.map((name) => (
            <div
              key={name}
              className="min-h-[72px] bg-white border border-border/60 rounded-xl flex items-center justify-center px-3 text-center font-heading font-bold text-sm text-foreground hover:border-primary/50 hover:shadow-md hover:text-primary transition-all duration-200 cursor-default"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
