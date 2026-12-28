import { Link } from 'react-router'
import type { Product } from '../../types/product'

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  return (
    <article className="notch group flex flex-col bg-surface">
      <div className="relative aspect-square bg-background">
        {product.image && (
          <img src={product.image} alt={product.name} className="size-full object-cover" />
        )}
        {discount > 0 && (
          <span className="absolute left-3 top-3 bg-primary px-2 py-1 font-mono text-xs font-bold text-background">
            -{discount}%
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute bottom-3 left-3 bg-background px-2 py-1 font-mono text-xs text-muted">
            ESGOTADO
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-xs text-muted">{product.sku}</p>
        <h3 className="mt-1 font-title font-semibold">
          <Link to={`/produtos/${product.slug}`} className="group-hover:text-primary">
            {product.name}
          </Link>
        </h3>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.specs.map((spec) => (
            <li key={spec} className="bg-background px-2 py-1 font-mono text-[11px] text-muted">
              {spec}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          {product.oldPrice && (
            <p className="font-mono text-xs text-muted line-through">
              {currency.format(product.oldPrice)}
            </p>
          )}
          <p className="font-mono text-xl font-bold text-primary">
            {currency.format(product.price)}
          </p>
        </div>
      </div>
    </article>
  )
}