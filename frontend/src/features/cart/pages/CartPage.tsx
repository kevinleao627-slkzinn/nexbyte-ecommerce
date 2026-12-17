import { useCart } from '../CartContext'
import { products } from '../../products/mocks'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export default function CartPage() {
  const { items, changeQuantity, removeItem } = useCart()

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId)
    return product ? [{ ...item, product }] : []
  })
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0)

  if (lines.length === 0) return <p>Seu carrinho está vazio.</p>

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Carrinho</h1>
      {lines.map(({ product, quantity }) => (
        <div key={product.id} className="mb-2 flex flex-wrap items-center gap-4 rounded-lg bg-surface p-4">
          <span className="flex-1">{product.name}</span>
          <button aria-label="Diminuir" onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
          <span>{quantity}</span>
          <button aria-label="Aumentar" onClick={() => changeQuantity(product.id, quantity + 1)}>+</button>
          <span>{currency.format(product.price * quantity)}</span>
          <button className="text-muted" onClick={() => removeItem(product.id)}>Remover</button>
        </div>
      ))}
      <p className="mt-4 text-right text-xl font-bold">Subtotal estimado: {currency.format(subtotal)}</p>
    </>
  )
}