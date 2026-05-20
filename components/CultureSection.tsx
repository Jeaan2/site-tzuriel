'use client'

import { useEffect, useRef } from 'react'
import { Handshake, Award, Lightbulb } from 'lucide-react'

const values = [
  {
    icon: Handshake,
    title: 'Parceria',
    body: 'Boas relações são essenciais no crescimento e desenvolvimento de qualquer empresa. Nosso foco é sempre desenvolver relacionamentos de longo prazo e ser o parceiro que sua empresa precisa para ir mais longe.',
  },
  {
    icon: Award,
    title: 'Qualidade',
    body: 'Temos orgulho de nossa habilidade em fornecer uma vasta seleção de matérias-primas e equipamentos de alta qualidade. Selecionamos nossa rede internacional de fornecedores com cuidado.',
  },
  {
    icon: Lightbulb,
    title: 'Competência',
    body: 'Buscamos estar sempre aptos a partilhar nosso conhecimento e experiências, visando criar algo que auxilie os processos de nossos clientes e parceiros através da identificação de suas necessidades.',
  },
]

export default function CultureSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
        })
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-pad" style={{ background: 'var(--navy)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="reveal text-label inline-block" style={{ color: 'var(--gold-light)' }}>
            Nossos valores
          </span>
          <div className="gold-line-center mt-3" />
          <h2
            className="reveal reveal-delay-1 text-white font-bold"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}
          >
            Conheça a Nossa Cultura
          </h2>
          <p className="reveal reveal-delay-2 text-white/50 max-w-xl mx-auto mt-4 leading-relaxed" style={{ fontSize: '0.9rem' }}>
            "Desde sua fundação, a Tzuriel vem se especializando no serviço às indústrias de
            diferentes setores localizadas na América Latina. A excelência da qualidade e o
            serviço são seu fundamento."
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`reveal reveal-delay-${i + 2} group relative p-8 border border-white/10 hover:border-gold/40 transition-all duration-400`}
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-gold transition-all duration-500 group-hover:w-full" />
                <div
                  className="w-11 h-11 flex items-center justify-center mb-6 border border-gold/25 group-hover:border-gold/50 transition-colors"
                  style={{ background: 'rgba(192,145,50,0.08)' }}
                >
                  <Icon size={19} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="text-white font-bold mb-3" style={{ fontSize: '1.1rem' }}>
                  {item.title}
                </h3>
                <p className="text-white/50 leading-relaxed" style={{ fontSize: '0.88rem' }}>
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
