import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { futureProjects } from '@/lib/data'
import { Card, CardContent } from '@/components/ui/card'

export function FutureProjects() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="py-24 bg-card border-y border-border"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container overflow-hidden">
        <div
          className={cn(
            'flex flex-col md:flex-row justify-between items-end gap-6 mb-16 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="max-w-xl">
            <h2 className="font-heading text-4xl font-bold mb-4">
              Pipeline do <span className="text-gradient">Futuro</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light">
              Projetos em fase de estruturação. Um pipeline robusto mapeado para alocação dos
              próximos veículos de investimento.
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-4xl font-heading font-bold text-white">
              R$ 1.0<span className="text-primary">B</span>
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-widest mt-1">
              Em Estruturação
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 gap-6 snap-x hide-scrollbar">
          {futureProjects.map((project, idx) => (
            <Card
              key={idx}
              className={cn(
                'min-w-[300px] md:min-w-[400px] shrink-0 bg-background border-border snap-start opacity-0',
                isInView && 'animate-fade-in-up',
              )}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <CardContent className="p-0 relative overflow-hidden group rounded-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent flex flex-col justify-end p-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-xs text-primary font-bold uppercase mb-1 block">
                        {project.type}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-white">{project.title}</h3>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground bg-black/50 backdrop-blur px-2 py-1 rounded">
                      {project.value}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}
