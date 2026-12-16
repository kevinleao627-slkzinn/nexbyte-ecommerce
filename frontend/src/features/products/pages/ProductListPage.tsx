import ProductCard from '../../../components/product/ProductCard'
import { products } from '../mocks'

export default function ProductListPage() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Produtos</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}