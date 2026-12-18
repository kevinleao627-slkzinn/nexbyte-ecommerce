import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../../../components/product/ProductCard'
import { products } from '../../products/mocks'

const categories = [
  { slug: 'placas-de-video', name: 'Placas de vídeo' },
  { slug: 'hardware', name: 'Hardware' },
  { slug: 'perifericos', name: 'Periféricos' },
  { slug: 'armazenamento', name: 'Armazenamento' },
  { slug: 'audio', name: 'Áudio' },
  { slug: 'monitores', name: 'Monitores' },
]

export default function HomePage() {
  return (
    <>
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

      <section className="mt-14">
        <p className="font-mono text-xs tracking-widest text-primary">// 01 — CATEGORIAS</p>
        <h2 className="mt-2 font-title text-3xl font-bold">Monte seu setup</h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/categorias/${category.slug}`}
              className="notch group flex h-32 flex-col justify-between bg-surface p-5 transition-colors hover:bg-primary hover:text-background"
            >
              <span className="font-mono text-xs text-muted group-hover:text-background">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-title text-lg font-semibold">{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-primary">// 02 — DESTAQUES</p>
            <h2 className="mt-2 font-title text-3xl font-bold">Escolhas NEXBYTE</h2>
          </div>
          <Link to="/produtos" className="flex items-center gap-2 text-sm font-semibold text-primary">
            Ver todos <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  )
}