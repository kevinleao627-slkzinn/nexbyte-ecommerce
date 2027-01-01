import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Countdown from '../../../components/ui/Countdown.tsx'
import { products } from '../../products/mocks'

const maxDiscount = Math.round(
  Math.max(
    0,
    ...products.map((p) => (p.oldPrice ? (1 - p.price / p.oldPrice) * 100 : 0)),
  ),
)

export default function OfferBanner() {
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
            // 03 — OFERTAS DA SEMANA
          </p>
          <h2 className="mt-2 font-title text-3xl font-bold lg:text-4xl">
            Upgrade em promoção. Sem enrolação.
          </h2>
          <p className="mt-3 text-muted">
            Até {maxDiscount}% de desconto em hardware e periféricos selecionados.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <Countdown />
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