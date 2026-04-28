import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { ArrowRight, BarChart3, Users } from 'lucide-react'

export function Hero() {
  const { ref, isInView } = useInView()

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.usecurling.com/p/1440/900?q=modern%20city%20skyline%20aerial"
          alt="Modern Architecture"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center mt-12">
        <div className={cn('max-w-4xl space-y-8 opacity-0', isInView && 'animate-fade-in-up')}>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight">
            Maxxima Empreendimentos
          </h1>

          <h2 className="text-2xl md:text-3xl text-white/90 font-medium font-heading max-w-3xl mx-auto leading-snug">
            Solidez. Execução. Diversificação. <br className="hidden md:block" /> Seu parceiro para
            investimentos reais de alto impacto.
          </h2>

          <p className="text-lg text-white/80 font-light max-w-2xl mx-auto">
            Mais de R$ 2,5 bilhões em ativos geridos, 15 anos de mercado e 100% de execução no
            prazo.
          </p>

          <div className="pt-4 pb-16">
            <Button
              onClick={scrollToPortfolio}
              size="lg"
              className="bg-gradient-accent hover:opacity-90 text-white font-semibold text-lg px-8 py-6 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Descubra Nossos Projetos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Glassmorphism Floating Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 text-left transform hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-primary/20 p-4 rounded-full">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Portfólio Diversificado</h3>
                <p className="text-white/70 text-sm">Real Estate, Energia e Agro</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 text-left transform hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-secondary/20 p-4 rounded-full">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Family Offices</h3>
                <p className="text-white/70 text-sm">Gestão de alto patrimônio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
