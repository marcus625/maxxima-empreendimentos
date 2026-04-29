import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function FinalCall() {
  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="py-16 md:py-20 bg-foreground text-white">
      <div className="container max-w-4xl text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-5 leading-tight">
          Sua próxima operação pode começar por uma conversa estratégica.
        </h2>
        <p className="text-white/75 text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto mb-8">
          Se a sua empresa busca um imóvel sob medida, uma estrutura corporativa para locação ou
          oportunidades de desenvolvimento em parceria com um grupo experiente, fale com a Maxxima.
        </p>
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-8 py-6 rounded-full hover:shadow-2xl transition-all duration-200 shadow-xl shadow-primary/20"
        >
          Entrar em contato
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </section>
  )
}
