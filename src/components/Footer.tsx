export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border py-16">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div>
            <img
              src="/Maxxima-Preta.png"
              alt="Maxxima Empreendimentos"
              className="h-8 w-auto"
            />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Empreendimentos imobiliários, energia e agropecuária.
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
              <a href="#atuacao" className="hover:text-primary transition-colors">
                Atuação
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-primary transition-colors">
                Portfólio
              </a>
            </li>
            <li>
              <a href="#built-to-suit" className="hover:text-primary transition-colors">
                Built to Suit
              </a>
            </li>
            <li>
              <a href="#contato" className="hover:text-primary transition-colors">
                Contato
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Informações</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>E-mail</li>
            <li>Telefone</li>
            <li>Endereço</li>
            <li>Redes sociais</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Contato</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Endereço institucional</li>
            <li>contato@maxxima.com.br</li>
            <li>+55 81 0000-0000</li>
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
