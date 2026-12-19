import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Search, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../../features/cart/CartContext'

export default function Header() {
  const navigate = useNavigate()
  const { items } = useCart()
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = String(new FormData(event.currentTarget).get('busca'))
    navigate(`/produtos?busca=${encodeURIComponent(term)}`)
  }

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-title text-xl font-bold tracking-wide">
          <img src="/logo/Monograma NB Geométrico em Preto e Branco.png" alt="" className="-ml-3 size-10 mix-blend-screen" />
          NEXBYTE
        </Link>

        <nav className="flex gap-7 text-sm font-medium text-muted lg:ml-12">
          <Link to="/produtos" className="hover:text-foreground">Produtos</Link>
          <Link to="/categorias/hardware" className="hover:text-foreground">Hardware</Link>
          <Link to="/categorias/perifericos" className="hover:text-foreground">Periféricos</Link>
          <Link to="/ofertas" className="text-primary">Ofertas</Link>
        </nav>

        <form
          onSubmit={handleSearch}
          className="order-last flex w-full items-center gap-3 rounded-lg border border-line bg-surface/50 px-4 py-2.5 lg:order-0 lg:w-auto lg:max-w-sm lg:flex-1"
        >
          <Search className="size-4 text-muted" />
          <input
            name="busca"
            aria-label="Buscar produtos"
            placeholder="Buscar produtos..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </form>

        <div className="ml-auto flex gap-6 text-sm font-medium">
          <Link to="/login" className="flex items-center gap-2">
            <User className="size-5" /> Conta
          </Link>
          <Link to="/carrinho" className="flex items-center gap-2">
            <ShoppingBag className="size-5" /> Carrinho
            <span className="grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-background">
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}