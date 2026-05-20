'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const products = [
  { title: 'Papéis', href: '/pt/papeis', img: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Papeis-1-1024x422.png' },
  { title: 'Metais', href: '/pt/metais', img: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Group-1029-1024x422.png' },
  { title: 'Equipamentos e Acessórios', href: '/pt/equipamentos-e-acessorios', img: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Group-905-2-1024x422.png' },
  { title: 'Têxteis e Mantas Industriais', href: '/pt/texteis-e-mantas-industriais', img: 'https://tzuriel.com.br/wp-content/uploads/2024/09/texteis-e-mantas-.png' },
  { title: 'Máquinas', href: '/pt/maquinas', img: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Group-1030-1-1024x422.png' },
  { title: 'Minerais Especiais', href: '/pt/minerais-especiais', img: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Group-905-3.png' },
]

export default function ProductsSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
        })
      },
      { threshold: 0.06 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="produtos" className="section-pad" style={{ background: 'var(--navy)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center mb-14">
          <span className="reveal text-label inline-block" style={{ color: 'var(--gold-light)' }}>Portfólio</span>
          <div className="gold-line-center mt-3" />
          <h2 className="reveal reveal-delay-1 text-white font-bold" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}>
            Variedades de Produtos
          </h2>
          <p className="reveal reveal-delay-2 text-white/45 mt-3" style={{ fontSize: '0.88rem' }}>
            Deixe-nos surpreendê-lo. Explore nossas categorias:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {products.map((product, i) => (
            <a
              key={product.title}
              href={product.href}
              className={`reveal reveal-delay-${Math.min(i + 2, 6)} group relative overflow-hidden block`}
              style={{ aspectRatio: '16/8' }}
            >
              <Image
                src={product.img}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-108"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ transform: 'scale(1)', transition: 'transform 0.7s ease' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(15,27,51,0.88) 0%, rgba(15,27,51,0.25) 60%, transparent 100%)' }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'rgba(192,145,50,0.12)' }}
              />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <h3 className="text-white font-bold transition-transform duration-300 group-hover:-translate-y-1" style={{ fontSize: '1.05rem' }}>
                  {product.title}
                </h3>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-gold/60">
                <ArrowRight size={13} className="text-gold" />
              </div>
            </a>
          ))}
        </div>

        <div className="reveal reveal-delay-5 text-center mt-10">
          <a href="/pt/produtos" className="btn-primary">
            Ver todos os produtos <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
