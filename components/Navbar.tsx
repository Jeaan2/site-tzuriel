'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronDown, Menu, X, Globe } from 'lucide-react'

type DropdownItem = { label: string; href: string }

const navLinks = [
  { label: 'Início', href: '/pt/inicio' },
  { label: 'Sobre nós', href: '/pt/sobre-nos' },
  {
    label: 'Produtos', href: '/pt/produtos',
    children: [
      { label: 'Papéis', href: '/pt/papeis' },
      { label: 'Metais', href: '/pt/metais' },
      { label: 'Têxteis e Mantas Industriais', href: '/pt/texteis-e-mantas-industriais' },
      { label: 'Equipamentos e Acessórios', href: '/pt/equipamentos-e-acessorios' },
      { label: 'Máquinas', href: '/pt/maquinas' },
      { label: 'Minerais Especiais', href: '/pt/minerais-especiais' },
    ] as DropdownItem[],
  },
  { label: 'Serviços', href: '/pt/servicos' },
  {
    label: 'Indústria', href: '/pt/industria-3',
    children: [
      { label: 'Alimentícia', href: '/pt/industria-alimenticia' },
      { label: 'Construção', href: '/pt/industria-construcao' },
      { label: 'Naval', href: '/pt/industria-naval' },
      { label: 'Vidro e Alumínio', href: '/pt/industria-vidro-e-aluminio' },
      { label: 'Couro', href: '/pt/industria-couro' },
      { label: 'Revestimento', href: '/pt/industria-revestimento' },
      { label: 'Abrasivos', href: '/pt/industria-abrasivos' },
    ] as DropdownItem[],
  },
  { label: 'Contato', href: '/pt/contato' },
]

const languages = [
  { code: 'PT', label: 'Português', href: '/pt/inicio' },
  { code: 'EN', label: 'English', href: '/en/home' },
  { code: 'ES', label: 'Español', href: '/es/pagina-inicial' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [langOpen, setLangOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navBg = scrolled ? 'bg-cream/95 backdrop-blur-md shadow-nav' : 'bg-transparent'
  const linkColor = scrolled ? 'text-navy' : 'text-white'
  const logoInvert = scrolled ? '' : 'brightness-0 invert'

  return (
    <>
      <header
        ref={dropdownRef}
        className={`fixed top-0 left-0 right-0 z-50 ${navBg}`}
        style={{ transition: 'background 0.35s ease, box-shadow 0.35s ease' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">

          {/* Logo */}
          <a href="/pt/inicio" className="flex-shrink-0">
            <Image
              src="https://tzuriel.com.br/wp-content/uploads/2023/11/Tzuriel-Logo.png"
              alt="Tzuriel"
              width={130}
              height={31}
              priority
              className={`transition-all duration-300 ${logoInvert}`}
              style={{ objectFit: 'contain' }}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative">
                  <button
                    className={`flex items-center gap-1 text-label ${linkColor} hover:text-gold transition-colors`}
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  >
                    {link.label}
                    <ChevronDown size={11} className={`transition-transform duration-200 ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 min-w-52 bg-white shadow-card border-t-2 transition-all duration-200 ${
                      openDropdown === link.label ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}
                    style={{ borderColor: 'var(--gold)' }}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {link.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-2.5 text-navy hover:bg-cream hover:text-gold transition-colors"
                        style={{ fontSize: '0.78rem', fontWeight: 500 }}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-label ${linkColor} hover:text-gold transition-colors`}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Right: Language + CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="relative">
              <button
                className={`flex items-center gap-1.5 text-label ${linkColor} hover:text-gold transition-colors`}
                onClick={() => setLangOpen(!langOpen)}
              >
                <Globe size={12} />
                PT
                <ChevronDown size={10} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-4 w-36 bg-white shadow-card border-t-2 py-1" style={{ borderColor: 'var(--gold)' }}>
                  {languages.map((lang) => (
                    <a
                      key={lang.code}
                      href={lang.href}
                      className="block px-4 py-2.5 text-navy hover:bg-cream hover:text-gold transition-colors"
                      style={{ fontSize: '0.78rem', fontWeight: 500 }}
                    >
                      {lang.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="/pt/contato" className="btn-primary !py-2.5 !px-5">
              Fale Conosco
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 ${linkColor}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col transition-opacity duration-350 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'var(--navy)' }}
      >
        <div className="h-20" />
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <Image
            src="https://tzuriel.com.br/wp-content/uploads/2023/11/Tzuriel-Logo.png"
            alt="Tzuriel" width={110} height={26}
            className="mb-10 brightness-0 invert"
          />
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.children ? (
                <>
                  <button
                    className="flex items-center justify-between w-full py-3 text-white text-sm font-semibold tracking-widest uppercase border-b border-white/10"
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  {openDropdown === link.label && (
                    <div className="pl-4 pt-1 pb-2">
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block py-2 text-white/55 text-sm hover:text-gold transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={link.href}
                  className="flex items-center py-3 text-white text-sm font-semibold tracking-widest uppercase border-b border-white/10 hover:text-gold transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              )}
            </div>
          ))}
          <div className="flex gap-4 mt-8">
            {languages.map((lang) => (
              <a key={lang.code} href={lang.href} className="text-white/40 hover:text-gold text-xs font-semibold tracking-widest uppercase transition-colors">
                {lang.code}
              </a>
            ))}
          </div>
          <a href="/pt/contato" className="btn-primary mt-8 w-full justify-center" onClick={() => setMobileOpen(false)}>
            Fale Conosco
          </a>
        </div>
      </div>
    </>
  )
}
