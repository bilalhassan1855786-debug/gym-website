import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Programs from '@/components/Programs'
import Trainers from '@/components/Trainers'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Programs />
      <Trainers />
      <Pricing />
      <Footer />
    </>
  )
}