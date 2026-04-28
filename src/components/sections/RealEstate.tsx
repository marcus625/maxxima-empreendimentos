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
      className="py-24 bg-white overflow-hidden"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container max-w-6xl">
        <div
          className={cn(
            'mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <div className="max-w-2xl">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
              Real Estate
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Imobiliário <span className="text-gradient">Corporativo</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Desenvolvimento de ativos prime em localizações estratégicas, focados em geração de
              renda contínua e valorização patrimonial.
            </p>
          </div>
        </div>

        <div
          className={cn('opacity-0', isInView && 'animate-fade-in-up')}
          style={{ animationDelay: '200ms' }}
        >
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
                  <div className="group relative overflow-hidden rounded-[2rem] border border-border/50 bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-white/90 text-foreground hover:bg-white border-0 font-bold px-3 py-1 shadow-sm backdrop-blur-sm">
                        Yield {project.yield}
                      </Badge>
                    </div>
                    <div className="p-8">
                      <h3 className="font-heading text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm font-medium">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:flex justify-end gap-2 mt-8">
              <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 bg-white border-border hover:bg-primary hover:text-white transition-colors" />
              <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 bg-white border-border hover:bg-primary hover:text-white transition-colors" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
