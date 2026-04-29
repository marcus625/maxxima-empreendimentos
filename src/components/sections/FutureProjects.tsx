import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { futureProjects } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function FutureProjects() {
  const { ref, isInView } = useInView()
  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="projetos"
      className="py-14 md:py-20 bg-muted/20 border-y border-border"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div
          className={cn(
            'flex flex-col md:flex-row justify-between md:items-end gap-6 mb-8 md:mb-10 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="max-w-2xl">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Novos ativos em implantação e desenvolvimento.
            </h2>
            <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
              Além dos ativos em operação, a Maxxima mantém projetos em implantação e áreas
              estratégicas para futuros empreendimentos, ampliando seu portfólio em logística,
              energia e desenvolvimento territorial.
            </p>
          </div>
          <Button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6 md:px-7 shadow-md md:shrink-0 w-full sm:w-auto"
          >
            Solicitar apresentação institucional
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {futureProjects.map((project, idx) => (
            <article
              key={project.title}
              className={cn(
                'overflow-hidden rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 opacity-0',
                isInView && 'animate-fade-in-up',
              )}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-700 hover:scale-105"
                />
              </div>
              <div className="p-5 bg-white">
                <div className="space-y-2">
                  <span className="text-xs text-primary font-bold uppercase mb-1 block">
                    {project.location}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <ul className="space-y-2 pt-2">
                    {project.details.map((detail) => (
                      <li key={detail} className="text-sm text-muted-foreground leading-relaxed">
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
