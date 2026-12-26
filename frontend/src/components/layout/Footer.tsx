import { Link } from 'react-router'

const columns = [
  {
    title: '// LOJA',
    links: [
      { to: '/produtos', label: 'Todos os produtos' },
      { to: '/categorias/hardware', label: 'Hardware' },
      { to: '/categorias/perifericos', label: 'Periféricos' },
      { to: '/ofertas', label: 'Ofertas' },
    ],
  },
  {
    title: '// ATENDIMENTO',
    links: [
      { to: '/ajuda', label: 'Central de ajuda' },
      { to: '/trocas', label: 'Trocas e devoluções' },
      { to: '/minha-conta/pedidos', label: 'Acompanhar pedido' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2 font-title text-xl font-bold tracking-wide">
            <img src="/logo/Monograma NB Geométrico em Preto e Branco(1).png" alt="" className="-ml-3 size-12 mix-blend-screen" />
            NEXBYTE
          </Link>
          <p className="mt-3 text-muted">Tecnologia que conecta você ao futuro.</p>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            loja online
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <p className="font-mono text-xs tracking-widest text-primary">{column.title}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-foreground">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="font-mono text-xs tracking-widest text-primary">// CONTATO</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>contato@nexbyte.com.br</li>
            <li>Seg a sex, 9h às 18h</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-xs text-muted">
          <p>© 2026 NEXBYTE. Todos os direitos reservados.</p>
          <p>Desenvolvido por Kevin Leão <a href="https://github.com/kevinleao627-slkzinn" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            NEXBYTE
          </a></p>
          <p>Pagamento simulado · Projeto de Portfólio</p>
        </div>
      </div>
    </footer>
  )
}