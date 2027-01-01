import { Link, Outlet } from 'react-router'
import { ArrowLeft } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 font-title text-xl font-bold tracking-wide">
            <img src="/logo/Monograma NB Geométrico em Preto e Branco(1).png" alt="" className="-ml-3 size-12 mix-blend-screen" />
            NEXBYTE
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 font-mono text-sm text-muted hover:text-primary"
          >
            <ArrowLeft className="size-4" /> voltar à loja
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-xs text-muted">
          <p>© {new Date().getFullYear()} NEXBYTE</p>
          <p>Pagamento simulado · projeto de portfólio</p>
        </div>
      </footer>
    </div>
  )
}