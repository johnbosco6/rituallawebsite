import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/home/Hero"
import { Categories } from "@/components/home/Categories"
import { BookingShowcase } from "@/components/home/BookingShowcase"
import { Features } from "@/components/home/Features"
import { BeautyShowcase } from "@/components/home/BeautyShowcase"
import { Recommended } from "@/components/home/Recommended"
import { ProfessionalPricing } from "@/components/home/ProfessionalPricing"
import { Testimonials } from "@/components/home/Testimonials"
import { Statistics } from "@/components/home/Statistics"
import { SEOContent } from "@/components/home/SEOContent"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Categories />
        <BookingShowcase />
        <Features />
        <BeautyShowcase />
        <Recommended />
        <ProfessionalPricing />
        <Testimonials />
        <Statistics />
        <SEOContent />
      </main>
      <Footer />
    </div>
  )
}
