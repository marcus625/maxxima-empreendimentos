import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { quickHighlights } from '@/lib/data'
import { ArrowRight, Building2, Clock, Factory, MapPinned } from 'lucide-react'

export function Hero() {
  const { ref, isInView } = useInView()
  const [scrollY, setScrollY] = useState(0)
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reducedMotion) return
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reducedMotion])

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const icons = [
    <Clock className="w-4 h-4 text-primary" />,
    <Building2 className="w-4 h-4 text-primary" />,
    <Factory className="w-4 h-4 text-primary" />,
    <MapPinned className="w-4 h-4 text-primary" />,
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-stretch pt-24 pb-8 md:pb-10 overflow-hidden bg-foreground"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/BG-Hero.png"
          alt=""
          role="presentation"
          className="w-full h-[115%] object-cover object-center"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/25 via-foreground/50 to-foreground/80" />
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center text-center max-w-6xl">
        <div
          className={cn(
            'w-full space-y-5 md:space-y-6 opacity-0',
            isInView && 'animate-fade-in-up',
          )}
        >
          <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-tight">
            Maxxima Empreendimentos
          </h1>

          <h2 className="text-xl md:text-3xl text-white/85 font-medium font-heading max-w-5xl mx-auto leading-snug">
            Empreendimentos que movimentam empresas, energia e territórios.
          </h2>

          <p className="text-base md:text-lg text-white/60 font-light max-w-4xl mx-auto leading-relaxed">
            Há 19 anos, a Maxxima Empreendimentos desenvolve, investe e administra ativos
            imobiliários, energéticos e agropecuários em diferentes regiões do Brasil, com foco em
            projetos de longo prazo, qualidade técnica e relações corporativas duradouras.
          </p>

          <div className="pt-2 pb-6 md:pb-10 flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Button
              onClick={scrollToPortfolio}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-semibold text-base md:text-lg px-7 md:px-8 py-5 md:py-6 rounded-full hover:shadow-2xl transition-all duration-200 shadow-xl shadow-primary/30"
            >
              Conheça o portfólio
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              onClick={scrollToContact}
              size="lg"
              variant="outline"
              className="bg-transparent border-white/35 text-white hover:bg-white/10 hover:border-white/60 font-semibold text-base md:text-lg px-7 md:px-8 py-5 md:py-6 rounded-full transition-all duration-200 shadow-lg"
            >
              Fale com a Maxxima
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full pt-1">
            {quickHighlights.map((highlight, idx) => (
              <div
                key={highlight}
                className="bg-white/8 backdrop-blur-md border border-white/15 p-3 md:p-4 rounded-xl flex items-center gap-3 text-left min-h-[88px] md:min-h-[96px] transform hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="bg-primary/25 p-2.5 rounded-full shrink-0">{icons[idx]}</div>
                <h3 className="text-white font-bold text-xs md:text-sm leading-snug">
                  {highlight}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
