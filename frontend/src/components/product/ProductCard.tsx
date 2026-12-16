import type { Product } from '../../types/product'

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-lg bg-surface p-4">
      <div className="mb-3 aspect-square rounded bg-background" />
      <p className="text-sm text-muted">{product.category}</p>
      <h2 className="font-semibold">{product.name}</h2>
      <p className="mt-2 text-xl font-bold text-primary">
        {currency.format(product.price)}
      </p>
    </article>
  )
}