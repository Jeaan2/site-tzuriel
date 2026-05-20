'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 10, suffix: '+', label: 'Anos de atuação no mercado' },
  { value: 6,  suffix: '',  label: 'Categorias de produtos importados' },
  { value: 7,  suffix: '',  label: 'Setores industriais atendidos' },
  { value: 3,  suffix: '',  label: 'Idiomas no atendimento' },
  { value: 3,  suffix: '',  label: 'Continentes conectados' },
]

function useCounter(target: number, duration = 1800, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(eased * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target, duration])
  return count
}

function StatItem({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const count = useCounter(value, 1800, active)
  return (
    <div className="text-center px-4">
      <div className="font-bold" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', color: 'var(--gold)', lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div className="text-muted mt-3 leading-snug" style={{ fontSize: '0.8rem', maxWidth: '9rem', margin: '0.75rem auto 0' }}>
        {label}
      </div>
    </div>
  )
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true)
          entries[0].target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-pad" style={{ background: 'var(--cream-dark)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center mb-16">
          <span className="reveal text-label inline-block">Nossa estrutura</span>
          <div className="gold-line-center mt-3" />
          <h2 className="reveal reveal-delay-1 heading-section">
            A competência gera <span style={{ color: 'var(--gold)' }}>parceria</span>
          </h2>
          <p className="reveal reveal-delay-2 text-muted max-w-lg mx-auto mt-4 leading-relaxed" style={{ fontSize: '0.9rem' }}>
            Com satisfação, informamos que mantemos parcerias sólidas e produtivas
            com diversas empresas há mais de uma década.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}>
              <StatItem value={stat.value} suffix={stat.suffix} label={stat.label} active={active} />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 mt-16">
          <div className="flex-1 h-px" style={{ background: 'rgba(192,145,50,0.2)' }} />
          <div className="w-2 h-2 rotate-45" style={{ background: 'rgba(192,145,50,0.4)' }} />
          <div className="flex-1 h-px" style={{ background: 'rgba(192,145,50,0.2)' }} />
        </div>
      </div>
    </section>
  )
}
