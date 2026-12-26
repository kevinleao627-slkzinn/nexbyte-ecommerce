import { Link, useParams } from 'react-router'
import { products } from '../mocks'
import { useCart } from '../../cart/CartContext'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const product = products.find((item) => item.slug === slug)

  if (!product) return <p>Produto não encontrado.</p>

  return (
    <>
      <Link to="/produtos" className="text-muted">← Voltar</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="aspect-square rounded-lg bg-surface" />
        <div>
          <p className="text-muted">{product.category}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="my-4 text-3xl font-bold text-primary">{currency.format(product.price)}</p>
          <p>{product.description}</p>
          <button
                onClick={() => addItem(product.id)}
                className="mt-4 rounded bg-primary px-4 py-2 font-semibold text-background"
                >
                  Adicionar ao carrinho
          </button>
        </div>
      </div>
    </>
  )
}