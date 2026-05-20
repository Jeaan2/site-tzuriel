'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: 'var(--navy)' }}
    >
      {/* Subtle radial gold glow — top right */}
      <div
        className="absolute right-0 top-0 w-[55%] h-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 75% 35%, rgba(192,145,50,0.12) 0%, transparent 65%)',
        }}
      />
      {/* Bottom fade to cream for smooth transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(15,27,51,0.4))' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — Content */}
          <div>
            {/* Eyebrow label */}
            <div
              className={`flex items-center gap-3 mb-8 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="w-8 h-0.5" style={{ background: 'var(--gold)' }} />
              <span className="text-label" style={{ color: 'var(--gold-light)' }}>
                Comércio Exterior Especializado
              </span>
            </div>

            {/* Heading */}
            <h1
              className={`text-white font-bold mb-6 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                fontSize: 'clamp(2.25rem, 5.5vw, 4.75rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                transitionDelay: '0.2s',
              }}
            >
              Comércio exterior{' '}
              <span style={{ color: 'var(--gold-light)' }}>facilitado por nós.</span>
            </h1>

            {/* Body text */}
            <p
              className={`text-white/65 leading-relaxed mb-10 max-w-md transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontSize: '1rem', fontWeight: 300, transitionDelay: '0.35s' }}
            >
              A TZURIEL oferece soluções e matérias-primas de alta qualidade —
              papéis especiais, metais e minerais. Conheça também as linhas de
              máquinas e equipamentos para indústria.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.5s' }}
            >
              <a href="#produtos" className="btn-primary">
                Nossos Produtos <ArrowRight size={14} />
              </a>
              <a href="/pt/contato" className="btn-outline">
                Fale Conosco
              </a>
            </div>

            {/* Mini stats row */}
            <div
              className={`flex items-stretch gap-0 mt-14 pt-8 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                borderTop: '1px solid rgba(192,145,50,0.25)',
                transitionDelay: '0.65s',
              }}
            >
              {[
                { value: '4', label: 'Idiomas de atendimento' },
                { value: '6', label: 'Categorias de produtos' },
                { value: 'LATAM', label: 'Mercado servido' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="flex flex-col justify-center"
                  style={{
                    paddingRight: i < 2 ? '2rem' : 0,
                    paddingLeft: i > 0 ? '2rem' : 0,
                    borderLeft: i > 0 ? '1px solid rgba(192,145,50,0.2)' : 'none',
                  }}
                >
                  <div
                    className="font-bold"
                    style={{ fontSize: '2rem', lineHeight: 1, color: 'var(--gold-light)', letterSpacing: '-0.02em' }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mt-1.5"
                    style={{ fontSize: '0.68rem', letterSpacing: '0.07em', fontWeight: 500, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase' }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Globe Illustration */}
          <div
            className={`relative flex justify-center lg:justify-end transition-all duration-1000 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
            style={{ transitionDelay: '0.3s' }}
          >
            <img
              src="/hero-globe.svg"
              alt="Tzuriel — Conectando continentes"
              width={460}
              height={560}
              className="relative z-10 w-full max-w-md lg:max-w-lg"
              style={{ filter: 'drop-shadow(0 24px 64px rgba(0,0,0,0.45))' }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#sobre"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '0.9s', color: 'rgba(255,255,255,0.35)' }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
          Explorar
        </span>
        <ChevronDown size={15} className="animate-bounce" />
      </a>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 h-14 overflow-hidden">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full" fill="var(--cream)">
          <path d="M0,56 C360,0 1080,72 1440,18 L1440,56 Z" />
        </svg>
      </div>
    </section>
  )
}
