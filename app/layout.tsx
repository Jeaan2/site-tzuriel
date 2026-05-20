import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tzuriel — Comércio Exterior Facilitado',
  description:
    'A Tzuriel oferece soluções e matérias-primas de alta qualidade — papéis especiais, metais, minerais, máquinas e equipamentos — conectando a América Latina com fornecedores da Europa e EUA.',
  keywords: [
    'comércio exterior', 'importação', 'exportação', 'América Latina',
    'papéis especiais', 'metais', 'minerais', 'máquinas industriais', 'Tzuriel',
  ],
  openGraph: {
    title: 'Tzuriel — Comércio Exterior Facilitado',
    description: 'Sua ponte global para importações de qualidade na América Latina.',
    url: 'https://tzuriel.com.br',
    siteName: 'Tzuriel',
    images: [{ url: 'https://tzuriel.com.br/wp-content/uploads/2023/11/Tzuriel-Logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="bg-cream text-charcoal antialiased" style={{ fontFamily: 'var(--font-montserrat), system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
