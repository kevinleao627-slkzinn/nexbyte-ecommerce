import { useEffect, useState } from 'react'

function endOfWeek() {
  const now = new Date()
  const end = new Date(now)
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7))
  end.setHours(23, 59, 59, 0)
  return end.getTime()
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function Countdown() {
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
    <div>
      <p className="mb-2 font-mono text-[11px] tracking-widest text-muted">ENCERRA EM</p>
      <div className="flex gap-2">
        {units.map((unit) => (
          <div key={unit.label} className="min-w-16 bg-background px-3 py-2 text-center">
            <p className="font-mono text-2xl font-bold text-primary">{pad(unit.value)}</p>
            <p className="font-mono text-[10px] text-muted">{unit.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}