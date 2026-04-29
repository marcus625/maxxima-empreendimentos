import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { realEstateSegments } from '@/lib/data'

export function RealEstate() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="atuacao"
      className="py-14 md:py-20 bg-white"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div
          className={cn(
            'mb-8 md:mb-10 flex flex-col gap-6 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="w-full">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
              Real Estate
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Imobiliário <span className="text-primary">Corporativo</span>
            </h2>
            <div className="max-w-none md:max-w-full text-muted-foreground text-base font-light leading-relaxed">
              <p>
                A Maxxima atua no desenvolvimento e gestão de empreendimentos imobiliários voltados
                para empresas que precisam de estrutura, localização estratégica e segurança
                contratual. Os projetos podem ser desenvolvidos por encomenda, no modelo Built to
                Suit, ou disponibilizados por meio de locação convencional.
              </p>
            </div>
          </div>
        </div>

        <div
          className={cn(
            'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
          style={{ animationDelay: '200ms' }}
        >
          {realEstateSegments.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-border/50 bg-white shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg md:text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
