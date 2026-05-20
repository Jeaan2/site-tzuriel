'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Phone } from 'lucide-react'

export default function ContactCTA() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
        })
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-pad" style={{ background: 'var(--cream-dark)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div
          className="flex flex-col lg:flex-row items-center justify-between gap-10 pt-16"
          style={{ borderTop: '1px solid rgba(192,145,50,0.2)' }}
        >
          <div className="text-center lg:text-left">
            <span className="reveal text-label inline-block">Contato comercial</span>
            <div className="gold-line mt-3 lg:mx-0 mx-auto" />
            <h2 className="reveal reveal-delay-1 heading-section max-w-lg">
              Nossa equipe está pronta{' '}
              <span style={{ color: 'var(--gold)' }}>para você</span>
            </h2>
            <p className="reveal reveal-delay-2 text-muted mt-4 leading-relaxed max-w-md" style={{ fontSize: '0.9rem' }}>
              Nossa equipe dedicada está pronta para ouvir mais sobre seu negócio e
              identificar o melhor produto para sua necessidade.
            </p>
          </div>
          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4 shrink-0">
            <a href="tel:+554136693669" className="btn-outline-navy flex items-center gap-2">
              <Phone size={14} /> (41) 3669-3669
            </a>
            <a href="/pt/contato" className="btn-primary">
              Entre em contato <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
