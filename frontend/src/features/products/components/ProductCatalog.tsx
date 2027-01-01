import { useSearchParams } from 'react-router'
import ProductCard from '../../../components/product/ProductCard'
import type { Product } from '../../../types/product'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const sortOptions = [
  { value: 'relevancia', label: 'Ordenar: relevância' },
  { value: 'maior-desconto', label: 'Maior desconto' },
  { value: 'menor-preco', label: 'Menor preço' },
  { value: 'maior-preco', label: 'Maior preço' },
  { value: 'nome', label: 'Nome (A–Z)' },
]

const discountOf = (p: Product) => (p.oldPrice ? 1 - p.price / p.oldPrice : 0)

type CheckRowProps = {
  label: string
  active: boolean
  count?: number
  onClick: () => void
}

function CheckRow({ label, active, count, onClick }: CheckRowProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="flex w-full items-center justify-between py-1.5 font-mono text-sm hover:text-primary"
    >
      <span className={active ? 'text-foreground' : 'text-muted'}>
        <span className="text-primary">[{active ? 'x' : '\u00a0'}]</span> {label}
      </span>
      {count !== undefined && (
        <span className="text-xs text-muted">{String(count).padStart(2, '0')}</span>
      )}
    </button>
  )
}

type ProductCatalogProps = {
  items: Product[]
  showCategoryFilter?: boolean
  scope?: string
  defaultSort?: string
}

export default function ProductCatalog({
  items,
  showCategoryFilter = false,
  scope,
  defaultSort = 'relevancia',
}: ProductCatalogProps) {
  const [params, setParams] = useSearchParams()

  const categories = [...new Set(items.map((p) => p.category))]
  const priceCeiling = Math.max(
    100,
    Math.ceil(Math.max(0, ...items.map((p) => p.price)) / 100) * 100,
  )

  const search = params.get('busca') ?? ''
  const selected = showCategoryFilter ? params.getAll('categoria') : []
  const maxPrice = Number(params.get('preco_max')) || priceCeiling
  const onlyInStock = params.get('estoque') === '1'
  const sort = params.get('ordem') ?? defaultSort

  function update(change: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params)
    change(next)
    setParams(next, { replace: true })
  }

  function toggleCategory(name: string) {
    update((next) => {
      const current = next.getAll('categoria')
      next.delete('categoria')
      const list = current.includes(name)
        ? current.filter((c) => c !== name)
        : [...current, name]
      list.forEach((c) => next.append('categoria', c))
    })
  }

  const term = search.toLowerCase()
  const filtered = items
    .filter((p) => p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term))
    .filter((p) => selected.length === 0 || selected.includes(p.category))
    .filter((p) => p.price <= maxPrice)
    .filter((p) => !onlyInStock || p.stock > 0)

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'maior-desconto') return discountOf(b) - discountOf(a)
    if (sort === 'menor-preco') return a.price - b.price
    if (sort === 'maior-preco') return b.price - a.price
    if (sort === 'nome') return a.name.localeCompare(b.name, 'pt-BR')
    return 0
})

  const userFilters = [
    search && `busca="${search}"`,
    selected.length > 0 && `categoria=${selected.join(',')}`,
    maxPrice < priceCeiling && `preco<=${maxPrice}`,
    onlyInStock && 'estoque=ativo',
  ].filter(Boolean)

  const commandParts = [scope, ...userFilters].filter(Boolean)

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="notch h-fit bg-surface p-5 lg:sticky lg:top-6">
        <p className="font-mono text-xs tracking-widest text-primary">// FILTROS</p>

        {showCategoryFilter && (
          <div className="mt-5">
            <p className="mb-2 font-mono text-xs text-muted">CATEGORIA</p>
            {categories.map((name) => (
              <CheckRow
                key={name}
                label={name}
                active={selected.includes(name)}
                count={items.filter((p) => p.category === name).length}
                onClick={() => toggleCategory(name)}
              />
            ))}
          </div>
        )}

        <div className="mt-6">
          <div className="mb-2 flex items-baseline justify-between font-mono text-xs text-muted">
            <span>PREÇO MÁX.</span>
            <span className="text-sm text-foreground">{currency.format(maxPrice)}</span>
          </div>
          <input
            type="range"
            aria-label="Preço máximo"
            min={0}
            max={priceCeiling}
            step={50}
            value={maxPrice}
            onChange={(event) =>
              update((next) => {
                const value = Number(event.target.value)
                if (value >= priceCeiling) next.delete('preco_max')
                else next.set('preco_max', String(value))
              })
            }
            className="w-full accent-primary"
          />
        </div>

        <div className="mt-6">
          <p className="mb-2 font-mono text-xs text-muted">DISPONIBILIDADE</p>
          <CheckRow
            label="Somente em estoque"
            active={onlyInStock}
            onClick={() =>
              update((next) => {
                if (onlyInStock) next.delete('estoque')
                else next.set('estoque', '1')
              })
            }
          />
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap gap-3">
          <input
            type="search"
            aria-label="Buscar no catálogo"
            placeholder="Buscar por nome ou código..."
            value={search}
            onChange={(event) =>
              update((next) => {
                if (event.target.value) next.set('busca', event.target.value)
                else next.delete('busca')
              })
            }
            className="min-w-56 flex-1 bg-surface px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:ring-1 focus:ring-primary"
          />
          <select
            aria-label="Ordenar por"
            value={sort}
            onChange={(event) => update((next) => next.set('ordem', event.target.value))}
            className="bg-surface px-4 py-2.5 font-mono text-sm outline-none focus:ring-1 focus:ring-primary"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-sm">
              <span className="text-primary">$</span> listar{' '}
              <span className="text-muted">
                {commandParts.length > 0 ? commandParts.join(' ') : '--todos'}
              </span>
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              → {sorted.length} {sorted.length === 1 ? 'resultado' : 'resultados'}
            </p>
          </div>
          {userFilters.length > 0 && (
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="font-mono text-xs text-primary hover:underline"
            >
              limpar filtros
            </button>
          )}
        </div>

        {sorted.length === 0 ? (
          <div className="notch mt-6 bg-surface p-8">
            <p className="font-mono text-sm text-primary">// nenhum resultado</p>
            <p className="mt-2 text-muted">
              Nenhum produto combina com esses filtros. Tente remover algum deles.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}