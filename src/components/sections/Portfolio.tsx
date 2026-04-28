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
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-muted"
              onClick={() => setSelectedItem(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                  <MapPin className="w-3 h-3" /> {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal/Dialog */}
        <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
          <DialogContent className="max-w-4xl bg-card border-border p-0 overflow-hidden">
            {selectedItem && (
              <div className="grid md:grid-cols-2 h-full max-h-[80vh]">
                <div className="h-64 md:h-full relative bg-muted">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur px-3 py-1 rounded text-xs font-bold text-primary">
                    {selectedItem.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col h-full overflow-y-auto">
                  <DialogHeader className="mb-6 text-left">
                    <DialogTitle className="font-heading text-3xl mb-2">
                      {selectedItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-base text-muted-foreground">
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
