import ProductCatalog from '../components/ProductCatalog'
import { products } from '../mocks'

export default function ProductListPage() {
  return (
    <>
      <header>
        <p className="font-mono text-xs tracking-widest text-primary">// CATÁLOGO</p>
        <h1 className="mt-2 font-title text-4xl font-bold">Tudo para o seu setup.</h1>
        <p className="mt-2 text-muted">
          Hardware, periféricos e tecnologia para o seu próximo upgrade.
        </p>
      </header>

      <ProductCatalog items={products} showCategoryFilter />
    </>
  )
}