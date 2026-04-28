export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border py-16">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center shadow-sm">
              <span className="font-heading font-bold text-white text-xl">M</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-wide text-foreground">
              Maxxima
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Solidez. Execução. Diversificação. Seu parceiro para investimentos reais de alto
            impacto.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Links Rápidos</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#quem-somos" className="hover:text-primary transition-colors">
                Quem Somos
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-primary transition-colors">
                Portfólio
              </a>
            </li>
            <li>
              <a href="#diferenciais" className="hover:text-primary transition-colors">
                Diferenciais
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Setores</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Imobiliário & Built to Suit</li>
            <li>Energia Renovável</li>
            <li>Agropecuária Sustentável</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Contato</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Av. Brigadeiro Faria Lima, 3477</li>
            <li>Itaim Bibi, São Paulo - SP</li>
            <li>contato@maxxima.com.br</li>
            <li>+55 11 3000-0000</li>
          </ul>
        </div>
      </div>

      <div className="container mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} Maxxima Empreendimentos. Todos os direitos reservados.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary transition-colors">
            Aviso Legal
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  )
}
