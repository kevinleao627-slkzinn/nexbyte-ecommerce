import Countdown from '../../../components/ui/Countdown'
import ProductCatalog from '../../products/components/ProductCatalog'
import { products } from '../../products/mocks'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const offers = products.filter((p) => p.oldPrice && p.oldPrice > p.price)

const maxDiscount = Math.round(
  Math.max(0, ...offers.map((p) => (1 - p.price / (p.oldPrice ?? p.price)) * 100)),
)
const maxSaving = Math.max(0, ...offers.map((p) => (p.oldPrice ?? p.price) - p.price))

const stats = [
  { label: 'OFERTAS ATIVAS', value: String(offers.length).padStart(2, '0'), highlight: false },
  { label: 'MAIOR DESCONTO', value: `-${maxDiscount}%`, highlight: true },
  { label: 'MAIOR ECONOMIA', value: currency.format(maxSaving), highlight: false },
]

export default function OfferPage() {
  return (
    <>
      <section
        className="notch relative overflow-hidden border-l-4 border-primary bg-[#101914] p-8 lg:p-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,197,94,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,197,94,0.07) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      >
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-primary">// OFERTAS DA SEMANA</p>
            <h1 className="mt-2 font-title text-4xl font-bold">Upgrade em promoção.</h1>
            <p className="mt-3 max-w-xl text-muted">
              Produtos selecionados com preço reduzido, enquanto durar o estoque.
            </p>
          </div>
          <Countdown />
        </div>

       <dl className="relative mt-8 grid gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
            <div
                key={stat.label}
                className={`notch p-5 ${stat.highlight ? 'bg-primary text-background' : 'bg-background'}`}
            >
            <dt
                className={`font-mono text-[11px] tracking-widest ${
                stat.highlight ? 'text-background/70' : 'text-muted'
                }`}
            >
                {stat.label}
            </dt>
            <dd
                className={`mt-2 font-mono text-3xl font-bold ${
                stat.highlight ? '' : 'text-primary'
                }`}
                >
                {stat.value}
            </dd>
        </div>
            ))}
        </dl>
      </section>

      <ProductCatalog
        items={offers}
        showCategoryFilter
        scope="ofertas"
        defaultSort="maior-desconto"
      />
    </>
  )
}