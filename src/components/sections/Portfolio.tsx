import { useState } from 'react'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { portfolioItems } from '@/lib/data'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { MapPin, Expand, Activity } from 'lucide-react'

export function Portfolio() {
  const { ref, isInView } = useInView()
  const [selectedItem, setSelectedItem] = useState<(typeof portfolioItems)[0] | null>(null)

  return (
    <section className="py-24 bg-background" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="container">
        <div className={cn('mb-16 text-center opacity-0', isInView && 'animate-fade-in-up')}>
          <h2 className="font-heading text-4xl font-bold mb-4">
            Galeria de <span className="text-gradient">Ativos</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            Conheça os detalhes de nossos projetos mais emblemáticos.
          </p>
        </div>

        <div
          className={cn(
            'columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          {portfolioItems.map((item, idx) => (
            <div
              key={item.id}
              className="break-inside-avoid group relative overflow-hidden rounded-[2rem] cursor-pointer bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-border/50"
              onClick={() => setSelectedItem(item)}
            >
              <div
                className={cn(
                  'overflow-hidden relative',
                  idx % 2 === 0 ? 'aspect-[4/5]' : 'aspect-square',
                )}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-secondary text-xs font-bold uppercase tracking-wider mb-2 bg-black/30 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                  {item.category}
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/80 text-sm flex items-center gap-1 font-medium transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <MapPin className="w-4 h-4" /> {item.location}
                </p>
              </div>
            </div>
          ))}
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

                  <div className="space-y-6 mt-auto">
                    <div className="flex items-center gap-4 pb-4 border-b border-border">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Localização</p>
                        <p className="font-semibold text-foreground">{selectedItem.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pb-4 border-b border-border">
                      <Expand className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Dimensão</p>
                        <p className="font-semibold text-foreground">{selectedItem.area}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Activity className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Status Operacional</p>
                        <p className="font-semibold text-foreground">{selectedItem.status}</p>
                      </div>
                    </div>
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
