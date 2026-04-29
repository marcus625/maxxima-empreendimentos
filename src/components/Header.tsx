import { useState, useEffect } from 'react'
import { navigationLinks } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-border py-4 shadow-sm'
          : 'bg-transparent border-b border-transparent py-6',
      )}
    >
      <div className="container flex items-center justify-between">
        <a href="#hero" className="z-50 relative">
          <img
            src={isScrolled ? '/Maxxima-Preta.png' : '/Maxxima-Branca.png'}
            alt="Maxxima Empreendimentos"
            className="h-8 w-auto transition-all duration-300"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className={cn(
                'text-sm font-medium transition-colors cursor-pointer',
                isScrolled
                  ? activeSection === link.href
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-primary'
                  : activeSection === link.href
                    ? 'text-white font-semibold'
                    : 'text-white/80 hover:text-white',
              )}
            >
              {link.label}
            </button>
          ))}
          <Button
            className="bg-primary hover:bg-primary/90 text-white font-semibold ml-4 rounded-full px-6 shadow-md hover:shadow-xl transition-all duration-200"
            onClick={() => handleNavClick('#contato')}
          >
            Fale com a Maxxima
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(isScrolled ? 'text-foreground' : 'text-white hover:bg-white/10')}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border flex flex-col pt-20">
              <nav className="flex flex-col gap-6">
                {navigationLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className="text-xl font-heading text-left font-medium text-foreground"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  className="bg-primary hover:bg-primary/90 text-white font-semibold mt-4 w-full rounded-full shadow-md"
                  onClick={() => handleNavClick('#contato')}
                >
                  Fale com a Maxxima
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
