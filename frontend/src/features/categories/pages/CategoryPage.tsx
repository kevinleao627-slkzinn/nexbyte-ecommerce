import { Link, useParams } from 'react-router'
import ProductCatalog from '../../products/components/ProductCatalog'
import { products } from '../../products/mocks'
import { categories } from '../data'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    return (
      <div className="notch bg-surface p-8">
        <p className="font-mono text-sm text-primary">// 404 — categoria não encontrada</p>
        <p className="mt-2 text-muted">Essa categoria não existe.</p>
        <Link to="/produtos" className="mt-4 inline-block font-mono text-sm text-primary hover:underline">
          ver catálogo completo →
        </Link>
      </div>
    )
  }

  const items = products.filter((p) => p.category === category.name)

  return (
    <>
      <header>
        <p className="font-mono text-xs tracking-widest text-primary">
          <Link to="/produtos" className="hover:underline">// CATÁLOGO</Link>
          {' / '}
          {category.name.toUpperCase()}
        </p>
        <h1 className="mt-2 font-title text-4xl font-bold">{category.name}</h1>
        <p className="mt-2 max-w-2xl text-muted">{category.description}</p>
      </header>

      <ProductCatalog items={items} scope={`categoria=${category.name}`} />
    </>
  )
}