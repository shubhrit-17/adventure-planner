import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Card } from "@/components/ui/card"

const destinations = [
  {
    name: "Positano",
    country: "Italy",
    image: "/images/positano.jpg",
  },
  {
    name: "Kyoto",
    country: "Japan",
    image: "/images/kyoto.jpg",
  },
  {
    name: "Paris",
    country: "France",
    image: "/images/paris.jpg",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image: "/images/bali.jpg",
  },
]

export function TrendingDestinations() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">
              Trending Destinations
            </h2>
            <p className="text-muted-foreground">
              Handpicked escapes for your next journey
            </p>
          </div>
          <Link
            href="/recommendations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <Link key={destination.name} href="/recommendations" className="group">
              <Card className="relative overflow-hidden aspect-[3/4] border-0">
                <Image
                  src={destination.image}
                  alt={`${destination.name}, ${destination.country}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {destination.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-white/80 text-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    {destination.country}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
