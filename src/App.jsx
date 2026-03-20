import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import FeaturedSchemes from './components/FeaturedSchemes'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-surface font-body text-on-surface antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <FeaturedSchemes />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
