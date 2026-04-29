import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { agroAssets, energyAssets } from '@/lib/data'
import { Leaf, MapPin, Zap } from 'lucide-react'
import type { ReactNode } from 'react'

function AssetGrid({
  assets,
  icon,
  isInView,
  featured = false,
  isDark = false,
}: {
  assets: Array<{ title: string; location: string; details: string[]; image?: string }>
  icon: ReactNode
  isInView: boolean
  featured?: boolean
  isDark?: boolean
}) {
  const cardClass = isDark
    ? 'bg-white/5 border-white/10 hover:bg-white/10'
    : 'bg-white border-border/50 hover:shadow-xl'
  const titleClass = isDark ? 'text-white' : 'text-foreground'
  const subtitleClass = isDark ? 'text-white/60' : 'text-muted-foreground'
  const iconBgClass = isDark ? 'bg-primary/20' : 'bg-primary/10'

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4',
        featured ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {assets.map((asset, idx) => (
        <div
          key={asset.title}
          className={cn(
            `rounded-2xl border transition-all duration-500 opacity-0 overflow-hidden ${cardClass}`,
            featured ? 'grid md:grid-cols-[42%_1fr]' : '',
            isInView && 'animate-fade-in-up',
          )}
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          {asset.image && featured && (
            <div className="min-h-[220px] md:min-h-full">
              <img
                src={asset.image}
                alt={asset.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {asset.image && !featured && (
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={asset.image}
                alt={asset.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}
          <div className="p-5">
            {!featured && !asset.image && (
              <div
                className={`w-11 h-11 ${iconBgClass} text-primary rounded-xl flex items-center justify-center mb-4`}
              >
                {icon}
              </div>
            )}
            <h3 className={`font-heading text-xl font-bold mb-2 ${titleClass}`}>{asset.title}</h3>
            <p className={`text-sm ${subtitleClass} font-semibold flex items-center gap-2 mb-4`}>
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              {asset.location}
            </p>
            <ul className="space-y-1.5">
              {asset.details.map((detail) => (
                <li key={detail} className={`text-sm ${subtitleClass} leading-relaxed`}>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

export function EnergyAgro() {
  const { ref: energyRef, isInView: isEnergyInView } = useInView()
  const { ref: agroRef, isInView: isAgroInView } = useInView()

  return (
    <>
      <section
        id="energia"
        className="py-14 md:py-20 bg-foreground"
        ref={energyRef as React.RefObject<HTMLDivElement>}
      >
        <div className="container max-w-6xl">
          <div
            className={cn('w-full mb-8 md:mb-10 opacity-0', isEnergyInView && 'animate-fade-in-up')}
          >
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/20 px-4 py-2 rounded-full inline-block mb-4">
              Energia
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Energia como ativo estratégico de longo prazo.
            </h2>
            <div className="text-white/60 text-base font-light leading-relaxed max-w-3xl">
              <p>
                No segmento de energia, a Maxxima participa de projetos de geração por meio de
                usinas hidrelétricas, pequenas centrais hidrelétricas e parques eólicos. Essa frente
                reforça a atuação do grupo em ativos produtivos, regulados e conectados ao
                desenvolvimento econômico do país.
              </p>
            </div>
          </div>

          <AssetGrid
            assets={energyAssets}
            icon={<Zap className="w-5 h-5" />}
            isInView={isEnergyInView}
            isDark
          />
        </div>
      </section>

      <section
        id="agropecuaria"
        className="py-14 md:py-20 bg-white border-y border-border/50"
        ref={agroRef as React.RefObject<HTMLDivElement>}
      >
        <div className="container max-w-6xl">
          <div
            className={cn('w-full mb-8 md:mb-10 opacity-0', isAgroInView && 'animate-fade-in-up')}
          >
            <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
              Agropecuária
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Propriedades rurais com vocação produtiva.
            </h2>
            <div className="text-muted-foreground text-base font-light leading-relaxed max-w-4xl">
              <p>
                A atuação agropecuária da Maxxima reúne propriedades voltadas para cria, recria e
                engorda de gado, com áreas produtivas no Pará e Tocantins. A operação combina escala
                territorial, capacidade de manejo e investimentos em estrutura produtiva.
              </p>
            </div>
          </div>

          <AssetGrid
            assets={agroAssets}
            icon={<Leaf className="w-5 h-5" />}
            isInView={isAgroInView}
            featured
          />
        </div>
      </section>
    </>
  )
}
