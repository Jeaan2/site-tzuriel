'use client'

import { useEffect, useRef } from 'react'
import { Search, Bell, DollarSign, MessageCircle, ArrowRight } from 'lucide-react'

const mainServices = [
  {
    flag: '🇺🇸🇪🇺',
    title: 'Importação EUA e Europa',
    desc: 'Indústrias que buscam produzir produtos de alta qualidade escolhem insumos importados com a confiança da nossa triagem direta com fornecedores na Europa e nos Estados Unidos.',
  },
  {
    flag: '🌎',
    title: 'Exportação para LATAM',
    desc: 'Indústrias de toda a América Latina recebem os insumos exportados pela Tzuriel com agilidade. Como se sua empresa tivesse um escritório local: falamos o idioma e temos proximidade geográfica.',
  },
]

const differentials = [
  {
    icon: Search,
    title: 'Triagem de fornecedores',
    desc: 'A escolha dos nossos parceiros é feita de forma minuciosa, com processo de testes de amostras e avaliação rigorosa dos fornecedores.',
  },
  {
    icon: Bell,
    title: 'Lembrete de compra',
    desc: 'Há anos em parceria com nossos clientes, entendemos suas necessidades e nos antecipamos no contato para evitar quebras de estoque.',
  },
  {
    icon: DollarSign,
    title: 'Cotação de preços justos',
    desc: 'Ficamos atentos para oferecer a melhor relação custo-benefício, buscando proporcionar o melhor para sua empresa.',
  },
  {
    icon: MessageCircle,
    title: 'Atendimento multi-idioma',
    desc: 'Yes, we do speak your language. Trabalhamos com equipe para atendimento em português (BR), inglês, espanhol e alemão.',
  },
]

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
        })
      },
      { threshold: 0.08 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-pad" style={{ background: 'var(--cream)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="mb-14">
          <span className="reveal text-label">Como atuamos</span>
          <div className="gold-line mt-3" />
          <div className="grid lg:grid-cols-2 gap-6 items-end">
            <h2 className="reveal reveal-delay-1 heading-section">
              Venda mais com a <span style={{ color: 'var(--gold)' }}>Tzuriel</span>
            </h2>
            <p className="reveal reveal-delay-2 text-muted leading-relaxed" style={{ fontSize: '0.9rem' }}>
              Triagem de fornecedores na Europa e EUA e importação dos melhores insumos,
              exportação para a América Latina de materiais ideais para um produto final de excelente qualidade.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {mainServices.map((svc, i) => (
            <div
              key={svc.title}
              className={`reveal reveal-delay-${i + 2} group relative overflow-hidden p-8 border border-gold/15 hover:border-gold/40 transition-all duration-400`}
              style={{ background: 'var(--cream-dark)' }}
            >
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="text-3xl mb-4 block">{svc.flag}</span>
              <h3 className="text-navy font-bold mb-3" style={{ fontSize: '1.1rem' }}>{svc.title}</h3>
              <p className="text-muted leading-relaxed" style={{ fontSize: '0.88rem' }}>{svc.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {differentials.map((diff, i) => {
            const Icon = diff.icon
            return (
              <div
                key={diff.title}
                className={`reveal reveal-delay-${Math.min(i + 3, 6)} p-6 border-l-2 hover:border-gold transition-colors duration-300`}
                style={{ background: 'var(--cream-dark)', borderColor: 'rgba(192,145,50,0.3)' }}
              >
                <div className="w-9 h-9 flex items-center justify-center mb-4" style={{ background: 'var(--gold-pale)' }}>
                  <Icon size={16} style={{ color: '#9A7120' }} strokeWidth={1.5} />
                </div>
                <h4 className="text-navy font-semibold mb-2" style={{ fontSize: '0.88rem' }}>{diff.title}</h4>
                <p className="text-muted leading-relaxed" style={{ fontSize: '0.82rem' }}>{diff.desc}</p>
              </div>
            )
          })}
        </div>

        <div className="reveal reveal-delay-5 mt-10">
          <a href="/pt/sobre-nos" className="btn-outline-navy">
            Mais sobre a Tzuriel <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
