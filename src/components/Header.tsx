import { useState, useEffect } from 'react'
import { navigationLinks } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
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
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-border py-4 shadow-sm'
          : 'bg-transparent py-6',
      )}
    >
      <div className="container flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 z-50 relative">
          <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center shadow-sm">
            <span className="font-heading font-bold text-white text-xl">M</span>
          </div>
          <span
            className={cn(
              'font-heading font-bold text-xl tracking-wide hidden sm:block',
              isScrolled ? 'text-foreground' : 'text-white',
            )}
          >
            Maxxima
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className={cn(
                'text-sm font-medium hover:text-primary transition-colors',
                isScrolled ? 'text-muted-foreground' : 'text-white/90 hover:text-white',
              )}
            >
              {link.label}
            </button>
          ))}
          <Button
            className="bg-gradient-accent text-white font-semibold hover:scale-105 transition-transform ml-4 rounded-full px-6 shadow-md"
            onClick={() => handleNavClick('#contato')}
          >
            Agende uma Reunião Estratégica
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(isScrolled ? 'text-foreground' : 'text-white')}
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
                  className="bg-gradient-accent text-white font-semibold mt-4 w-full rounded-full shadow-md"
                  onClick={() => handleNavClick('#contato')}
                >
                  Agende uma Reunião Estratégica
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
