import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <section className="mt-2 grid overflow-hidden rounded-2xl border border-line bg-[#101914] lg:grid-cols-[540fr_738fr]">
      <div className="flex flex-col items-start justify-center p-8 lg:p-12">
        <span className="flex items-center gap-2 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-bold">
          <span className="size-2 rounded-full bg-foreground" /> ESPECIAL HARDWARE
        </span>
        <p className="mt-4 text-xs font-bold tracking-widest text-primary">NEXBYTE / PERFORMANCE EM ALTA</p>
        <h1 className="mt-4 font-title text-4xl font-bold leading-tight tracking-tight lg:text-[52px] lg:leading-[1.08]">
          Seu próximo upgrade começa aqui.
        </h1>
        <p className="mt-5 text-muted">Tecnologia que conecta você ao futuro.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/ofertas" className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background">
            Explorar ofertas <ArrowRight className="size-4" />
          </Link>
          <Link to="/produtos" className="rounded-lg border border-line px-4 py-3 text-sm font-semibold">
            Ver catálogo
          </Link>
        </div>
      </div>
      <img src="/images/Gemini_Generated_Image_aa4923e773a8634c.jpeg" alt="Placa de vídeo com duas ventoinhas" className="h-full min-h-64 w-full object-cover lg:h-118" />
    </section>
  )
}