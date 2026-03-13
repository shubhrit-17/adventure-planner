import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TrendingDestinations } from "@/components/trending-destinations"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrendingDestinations />
      </main>
      <Footer />
    </div>
  )
}
