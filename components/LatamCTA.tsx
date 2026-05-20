'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function LatamCTA() {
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
    <section
      className="relative section-pad overflow-hidden"
      style={{ background: 'var(--navy-dark)' }}
      ref={ref}
    >
      {/* Decorative icon */}
      <div className="absolute right-8 lg:right-24 top-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none">
        <Image
          src="https://tzuriel.com.br/wp-content/uploads/2024/01/icon-logo.png"
          alt="" width={200} height={182}
          className="brightness-0 invert"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="reveal text-label inline-block" style={{ color: 'var(--gold-light)' }}>
            Oportunidade de mercado
          </span>
          <div className="gold-line mt-3" />
          <h2
            className="reveal reveal-delay-1 text-white font-bold mb-6"
            style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)', lineHeight: 1.15 }}
          >
            Aproxime-se das oportunidades na{' '}
            <span style={{ color: 'var(--gold-light)' }}>América Latina</span>
          </h2>
          <p className="reveal reveal-delay-2 text-white/55 leading-relaxed mb-10" style={{ fontSize: '0.95rem', maxWidth: '30rem' }}>
            É como se sua indústria tivesse um escritório aqui: falamos o idioma,
            temos proximidade geográfica e representamos a sua marca com excelência.
          </p>
          <a href="/pt/contato" className="btn-primary reveal reveal-delay-3">
            Venda na LATAM <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
