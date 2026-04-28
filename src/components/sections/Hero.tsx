import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function Hero() {
  const { ref, isInView } = useInView()

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.usecurling.com/p/1440/900?q=modern%20architecture&color=black"
          alt="Architecture Background"
          className="w-full h-full object-cover opacity-50 bg-fixed object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center">
        <div className={cn('max-w-4xl space-y-8 opacity-0', isInView && 'animate-fade-in-up')}>
          <div className="inline-block">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-4 block">
              Asset Management & Development
            </span>
          </div>

          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight">
            Execução impecável para <br className="hidden md:block" />
            <span className="text-gradient">investimentos reais</span>.
          </h1>

          <p className="text-lg md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
            Solidez. Execução. Diversificação. Seu parceiro premium para projetos de alto impacto em
            Real Estate, Energia e Agropecuária.
          </p>

          <div className="pt-8">
            <Button
              onClick={scrollToPortfolio}
              size="lg"
              className="bg-gradient-accent hover:opacity-90 text-background font-semibold text-lg px-8 py-6 rounded-none hover:scale-105 transition-transform duration-300 shadow-elevation"
            >
              Descubra Nossos Projetos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
