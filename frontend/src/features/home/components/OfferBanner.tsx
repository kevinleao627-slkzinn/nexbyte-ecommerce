import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { products } from '../../products/mocks'

const maxDiscount = Math.round(
  Math.max(
    0,
    ...products.map((p) => (p.oldPrice ? (1 - p.price / p.oldPrice) * 100 : 0)),
  ),
)

function endOfWeek() {
  const now = new Date()
  const end = new Date(now)
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7))
  end.setHours(23, 59, 59, 0)
  return end.getTime()
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function OfferBanner() {
  const [end] = useState(endOfWeek)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const left = Math.max(0, end - now)
  const units = [
    { label: 'DIAS', value: Math.floor(left / 86_400_000) },
    { label: 'HRS', value: Math.floor(left / 3_600_000) % 24 },
    { label: 'MIN', value: Math.floor(left / 60_000) % 60 },
    { label: 'SEG', value: Math.floor(left / 1000) % 60 },
  ]

  return (
    <section
      className="notch relative mb-14 mt-14 overflow-hidden border-l-4 border-primary bg-[#101914] p-8 lg:p-10"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(34,197,94,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,197,94,0.07) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-1/3 select-none font-mono text-[180px] font-bold leading-none text-primary/10 max-lg:hidden"
      >
        -{maxDiscount}%
      </span>

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-primary">
            // OFERTAS DA SEMANA
          </p>
          <h2 className="mt-2 font-title text-3xl font-bold lg:text-4xl">
            Upgrade em promoção. Sem enrolação.
          </h2>
          <p className="mt-3 text-muted">
            Até {maxDiscount}% de desconto em hardware e periféricos selecionados.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <div>
            <p className="mb-2 font-mono text-[11px] tracking-widest text-muted">
              ENCERRA EM
            </p>
            <div className="flex gap-2">
              {units.map((unit) => (
                <div key={unit.label} className="min-w-16 bg-background px-3 py-2 text-center">
                  <p className="font-mono text-2xl font-bold text-primary">{pad(unit.value)}</p>
                  <p className="font-mono text-[10px] text-muted">{unit.label}</p>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/ofertas"
            className="notch flex items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-background"
          >
            Ver ofertas da semana <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}