import { Hammer, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Hammer className="text-primary w-8 h-8" />
              <span className="text-2xl font-bold tracking-tighter">BEM ESTAR</span>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Transformando casas em lares através de móveis planejados que unem design, funcionalidade e o mais alto padrão de acabamento.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Navegação</h4>
            <ul className="flex flex-col gap-4 text-zinc-400">
              <li><a href="#home" className="hover:text-primary transition-colors">Início</a></li>
              <li><a href="#benefits" className="hover:text-primary transition-colors">Diferenciais</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Projetos</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Avaliações</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Contato</h4>
            <ul className="flex flex-col gap-4 text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>Centro, Diadema - SP, 04476-240</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span>11 94887-7848</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span>contato@marcenariabemestar.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Horário de Funcionamento</h4>
            <ul className="flex flex-col gap-2 text-zinc-400">
              <li>Segunda a Sexta: 08:00 às 18:00</li>
              <li>Sábado: 08:00 às 13:00</li>
              <li>Domingo: Fechado</li>
            </ul>
            <div className="mt-8">
              <span className="inline-block px-3 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-full border border-green-500/20">
                ABERTO AGORA
              </span>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:row items-center justify-between gap-6 text-sm text-zinc-500">
          <p>© 2026 Marcenaria Bem Estar. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
