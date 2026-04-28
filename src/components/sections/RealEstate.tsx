import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { realEstateProjects } from '@/lib/data'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Badge } from '@/components/ui/badge'

export function RealEstate() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="portfolio"
      className="py-24 bg-background overflow-hidden"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div className={cn('mb-16 opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-4xl font-bold mb-4">
            Portfólio <span className="text-gradient">Imobiliário</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl font-light">
            Desenvolvimento de ativos prime em localizações estratégicas, focados em geração de
            renda contínua e valorização patrimonial.
          </p>
        </div>

        <div className={cn('opacity-0 animation-delay-200', isInView && 'animate-fade-in-up')}>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {realEstateProjects.map((project) => (
                <CarouselItem key={project.id} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                  <div className="group relative overflow-hidden rounded-xl border border-border bg-card">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-primary text-background hover:bg-primary border-0 font-bold px-3 py-1">
                        Yield {project.yield}
                      </Badge>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm flex items-center gap-2">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="left-0 -translate-x-1/2 bg-background border-border hover:bg-muted text-foreground" />
              <CarouselNext className="right-0 translate-x-1/2 bg-background border-border hover:bg-muted text-foreground" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
