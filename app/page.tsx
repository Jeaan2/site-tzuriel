import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import CultureSection from '@/components/CultureSection'
import StatsSection from '@/components/StatsSection'
import ServicesSection from '@/components/ServicesSection'
import ProductsSection from '@/components/ProductsSection'
import LatamCTA from '@/components/LatamCTA'
import ContactCTA from '@/components/ContactCTA'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <CultureSection />
        <StatsSection />
        <ServicesSection />
        <ProductsSection />
        <LatamCTA />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
