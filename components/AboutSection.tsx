'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
        })
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre" className="section-pad bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="reveal relative">
            <div className="relative overflow-hidden">
              <Image
                src="https://tzuriel.com.br/wp-content/uploads/2024/01/banner-nossa-cultura.png"
                alt="Nossa Cultura — Tzuriel"
                width={680}
                height={500}
                className="w-full h-auto object-cover"
              />
              <div className="absolute -bottom-4 -right-4 w-20 h-20" style={{ border: '1px solid rgba(192,145,50,0.35)', zIndex: -1 }} />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-8 bg-navy text-white px-6 py-4 shadow-card-hover">
              <div className="text-gold font-bold" style={{ fontSize: '2rem', lineHeight: 1 }}>+10</div>
              <div className="text-white/60 mt-1" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                Anos de mercado
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <div className="reveal">
              <span className="text-label">Nossa história</span>
              <div className="gold-line mt-3" />
            </div>
            <h2 className="heading-section reveal reveal-delay-1 mb-4">Conectando continentes</h2>
            <p className="reveal reveal-delay-2 font-semibold mb-5" style={{ color: 'var(--gold)', fontSize: '1rem' }}>
              Sua ponte global para importações de qualidade na América Latina
            </p>
            <p className="reveal reveal-delay-3 text-muted leading-relaxed mb-4" style={{ fontSize: '0.95rem' }}>
              Com contatos diretos e expertise, eliminamos a burocracia, permitindo que
              empresas obtenham produtos de qualidade com agilidade e confiança.
            </p>
            <p className="reveal reveal-delay-3 text-muted leading-relaxed mb-8" style={{ fontSize: '0.95rem' }}>
              A Tzuriel é seu facilitador global, conectando continentes para impulsionar
              negócios. Desde sua fundação, vem se especializando no serviço às indústrias
              de diferentes setores localizadas na América Latina.
            </p>
            <a href="/pt/contato" className="btn-outline-navy reveal reveal-delay-4">
              Fale com nosso comercial <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
