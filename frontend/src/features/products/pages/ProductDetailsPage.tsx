import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useCart } from '../../cart/CartContext'
import { categories } from '../../categories/data'
import { products } from '../mocks'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function Gallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0)

  return (
    <div>
      <div className="notch aspect-square bg-surface lg:aspect-4/3">
        {images[selected] && (
          <img src={images[selected]} alt={name} className="size-full object-cover" />
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Ver imagem ${index + 1}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`size-20 overflow-hidden bg-surface ${
                index === selected ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return (
      <div className="notch bg-surface p-8">
        <p className="font-mono text-sm text-primary">// 404 — produto não encontrado</p>
        <Link to="/produtos" className="mt-4 inline-block font-mono text-sm text-primary hover:underline">
          ver catálogo completo →
        </Link>
      </div>
    )
  }

  const category = categories.find((c) => c.name === product.category)
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const images = product.images ?? (product.image ? [product.image] : [])

  const specRows =
    product.specTable ?? [
      { label: 'Categoria', value: product.category },
      { label: 'Código', value: product.sku },
      { label: 'Destaques', value: product.specs.join(' · ') },
    ]

  const stockLabel =
    product.stock === 0
      ? 'Esgotado'
      : product.stock <= 5
        ? `Últimas ${product.stock} unidades`
        : 'Em estoque'

  function handleAdd() {
    if (!product) return
    addItem(product.id)
    setAdded(true)
  }

  return (
    <>
      <nav className="font-mono text-xs text-muted">
        <Link to="/" className="hover:text-foreground">Início</Link>
        {' / '}
        {category ? (
          <Link to={`/categorias/${category.slug}`} className="hover:text-foreground">
            {product.category}
          </Link>
        ) : (
          product.category
        )}
        {' / '}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Gallery key={product.id} images={images} name={product.name} />

          <section className="mt-10">
            <p className="font-mono text-xs tracking-widest text-primary">// VISÃO GERAL</p>
            <h2 className="mt-2 font-title text-2xl font-bold">
              {product.overviewTitle ?? product.name}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              {product.overview ?? product.description}
            </p>
          </section>
        </div>

        <div className="space-y-6">
          <section className="notch bg-surface p-6">
            <p className="font-mono text-xs tracking-widest text-primary">
              {product.category.toUpperCase()}
            </p>
            <h1 className="mt-2 font-title text-3xl font-bold">{product.name}</h1>
            <p className="mt-2 font-mono text-xs text-muted">SKU {product.sku}</p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {product.specs.map((spec) => (
                <li key={spec} className="bg-background px-2 py-1 font-mono text-[11px] text-muted">
                  {spec}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-line pt-6">
              {product.oldPrice && (
                <p className="flex items-center gap-2 font-mono text-sm text-muted">
                  <span className="line-through">{currency.format(product.oldPrice)}</span>
                  <span className="bg-primary px-2 py-0.5 text-xs font-bold text-background">
                    -{discount}%
                  </span>
                </p>
              )}
              <p className="mt-1 font-mono text-4xl font-bold text-primary">
                {currency.format(product.price)}
              </p>
            </div>

            <p className="mt-4 flex items-center gap-2 font-mono text-sm">
              <span
                className={`size-2 rounded-full ${product.stock === 0 ? 'bg-muted' : 'bg-primary'}`}
              />
              <span className={product.stock === 0 ? 'text-muted' : ''}>{stockLabel}</span>
            </p>

            <button
              type="button"
              disabled={product.stock === 0}
              onClick={handleAdd}
              className="notch mt-5 flex w-full items-center justify-between bg-primary px-5 py-3.5 font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:bg-background disabled:text-muted"
            >
              {product.stock === 0 ? 'Produto esgotado' : 'Adicionar ao carrinho'}
              <ArrowRight className="size-4" />
            </button>

            {added && (
              <Link
                to="/carrinho"
                className="mt-3 block font-mono text-sm text-primary hover:underline"
              >
                // adicionado — ver carrinho →
              </Link>
            )}
          </section>

          <section className="notch bg-surface p-6">
            <p className="font-mono text-xs tracking-widest text-primary">
              // ESPECIFICAÇÕES TÉCNICAS
            </p>
            <dl className="mt-4">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between gap-4 border-b border-line py-3 text-sm last:border-0"
                >
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="text-right font-mono">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </>
  )
}