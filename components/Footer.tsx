import Image from 'next/image'
import { Mail, Phone } from 'lucide-react'

const institutional = [
  { label: 'Sobre nós', href: '/pt/sobre-nos' },
  { label: 'Termos e Políticas', href: '/pt/termos' },
]

const commercial = [
  { label: 'Produtos', href: '/pt/produtos' },
  { label: 'Serviços', href: '/pt/servicos' },
  { label: 'Indústria', href: '/pt/industria-3' },
  { label: 'Contato', href: '/pt/contato' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy-dark)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Image
              src="https://tzuriel.com.br/wp-content/uploads/2024/01/logo-footer-tzuriel.png"
              alt="Tzuriel" width={130} height={22}
              className="mb-5" style={{ objectFit: 'contain' }}
            />
            <p className="text-white/40 leading-relaxed mb-6" style={{ fontSize: '0.85rem' }}>
              Servindo a América Latina<br />com o que há de melhor.
            </p>
            <div className="flex flex-col gap-2.5">
              <a href="mailto:tzuriel@tzuriel.com.br" className="flex items-center gap-2.5 text-white/35 hover:text-gold transition-colors" style={{ fontSize: '0.78rem' }}>
                <Mail size={12} /> tzuriel@tzuriel.com.br
              </a>
              <a href="tel:+554136693669" className="flex items-center gap-2.5 text-white/35 hover:text-gold transition-colors" style={{ fontSize: '0.78rem' }}>
                <Phone size={12} /> (41) 3669-3669
              </a>
            </div>
          </div>

          {/* Institutional */}
          <div>
            <h5 className="text-white font-semibold mb-5" style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Institucional
            </h5>
            <ul className="flex flex-col gap-3">
              {institutional.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/40 hover:text-gold transition-colors" style={{ fontSize: '0.85rem' }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Commercial */}
          <div>
            <h5 className="text-white font-semibold mb-5" style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Comercial
            </h5>
            <ul className="flex flex-col gap-3">
              {commercial.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/40 hover:text-gold transition-colors" style={{ fontSize: '0.85rem' }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* QR Code */}
          <div>
            <h5 className="text-white font-semibold mb-5" style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Acesso rápido
            </h5>
            <div className="bg-white p-2 inline-block mb-3">
              <Image src="https://tzuriel.com.br/wp-content/uploads/2024/05/qrcode-pt.png" alt="QR Code" width={90} height={90} />
            </div>
            <p className="text-white/30" style={{ fontSize: '0.72rem' }}>
              Escaneie para acessar<br />o site pelo celular
            </p>
          </div>
        </div>
      </div>

      <div className="h-px" style={{ background: 'rgba(192,145,50,0.12)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/20" style={{ fontSize: '0.72rem' }}>
          © {new Date().getFullYear()} Tzuriel. Todos os direitos reservados.
        </p>
        <div className="flex gap-5">
          {[{ code: 'PT', href: '/pt/inicio' }, { code: 'EN', href: '/en/home' }, { code: 'ES', href: '/es/pagina-inicial' }].map((lang) => (
            <a key={lang.code} href={lang.href} className="text-white/20 hover:text-gold transition-colors" style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em' }}>
              {lang.code}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
