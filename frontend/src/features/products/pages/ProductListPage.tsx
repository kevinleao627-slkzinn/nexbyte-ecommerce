import ProductCard from '../../../components/product/ProductCard'
import { products } from '../mocks'
import { useSearchParams } from 'react-router'

export default function ProductListPage() {
  const [params] = useSearchParams()
  const term = (params.get('busca') ?? '').toLowerCase()
  const filtered = products.filter((p) => p.name.toLowerCase().includes(term))
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Produtos</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}