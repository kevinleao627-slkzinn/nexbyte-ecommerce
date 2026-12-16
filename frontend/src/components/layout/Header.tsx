import { Link, NavLink } from 'react-router'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'text-primary' : 'text-muted hover:text-foreground'

export default function Header() {
  return (
    <header className="bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-primary">NEXBYTE</Link>
        <nav className="flex gap-4">
          <NavLink to="/" className={linkClass}>Início</NavLink>
          <NavLink to="/produtos" className={linkClass}>Produtos</NavLink>
          <NavLink to="/carrinho" className={linkClass}>Carrinho</NavLink>
        </nav>
      </div>
    </header>
  )
}