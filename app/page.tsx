import Hero from '@/components/Hero'
import ServiceGrid from '@/components/ServiceGrid'
import Gallery from '@/components/Gallery'
import WhyUs from '@/components/WhyUs'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <ServiceGrid />
      <Gallery />
      <WhyUs />
      <ContactForm />
      <Footer />
    </main>
  )
}
