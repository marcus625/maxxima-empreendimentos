import { useState } from 'react'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { portfolioItems } from '@/lib/data'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { ArrowRight, MapPin } from 'lucide-react'

export function Portfolio() {
  const { ref, isInView } = useInView()
  const [selectedItem, setSelectedItem] = useState<(typeof portfolioItems)[0] | null>(null)

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="portfolio"
      className="py-14 md:py-20 bg-muted/20"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container">
        <div
          className={cn('mb-8 md:mb-10 text-center opacity-0', isInView && 'animate-fade-in-up')}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Portfólio imobiliário em <span className="text-primary">destaque</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto font-light">
            Projetos que traduzem escala, técnica e permanência. A Maxxima desenvolveu e participa
            de empreendimentos em diferentes formatos, regiões e setores.
          </p>
        </div>

        <div
          className={cn(
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          {portfolioItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="group overflow-hidden rounded-2xl cursor-pointer bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-border/50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              onClick={() => setSelectedItem(item)}
            >
              <div className="overflow-hidden relative aspect-[16/10]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm flex items-center gap-1.5 font-medium mb-3">
                  <MapPin className="w-4 h-4 text-primary" /> {item.location}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex text-sm font-semibold text-primary">
                  Ver detalhes
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 md:mt-12 flex justify-center">
          <Button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-7 shadow-md"
          >
            Ver mais empreendimentos
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        {/* Modal/Dialog */}
        <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
          <DialogContent className="max-w-4xl bg-white border-border/50 p-0 overflow-hidden rounded-[2rem]">
            {selectedItem && (
              <div className="grid md:grid-cols-2 h-full max-h-[80vh]">
                <div className="h-64 md:h-full relative bg-muted">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                    {selectedItem.category}
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col h-full overflow-y-auto bg-white">
                  <DialogHeader className="mb-8 text-left">
                    <DialogTitle className="font-heading text-4xl mb-4 text-foreground">
                      {selectedItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-lg text-muted-foreground leading-relaxed">
                      {selectedItem.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4 mt-auto">
                    <div className="flex items-center gap-4 pb-4 border-b border-border">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Localização</p>
                        <p className="font-semibold text-foreground">{selectedItem.location}</p>
                      </div>
                    </div>
                    {selectedItem.details.map((detail) => (
                      <p
                        key={detail}
                        className="text-sm text-muted-foreground border-b border-border pb-4 last:border-b-0"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
