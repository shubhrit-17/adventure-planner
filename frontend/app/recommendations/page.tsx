"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { RecommendationsHeader } from "@/components/recommendations-header"
import { RecommendationCard } from "@/components/recommendation-card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const filters = [
  { id: "top-matches", label: "Top Matches" },
  { id: "under-15k", label: "Under ₹15,000" },
  { id: "nature", label: "Nature" },
  { id: "culture", label: "Culture" },
]

const destinations = [
  {
    id: 1,
    destination: "Kyoto",
    country: "Japan",
    region: "Honshu Island",
    matchPercent: 95,
    season: "Best in Spring",
    cost: 85000,
    description: "Experience the perfect blend of ancient traditions and modern serenity amidst historic temples and Zen gardens.",
    image: "/images/kyoto.jpg",
  },
  {
    id: 2,
    destination: "Santorini",
    country: "Greece",
    region: "Cyclades Islands",
    matchPercent: 92,
    season: "Best in Summer",
    cost: 120000,
    description: "Iconic whitewashed houses perched on volcanic cliffs offering the world's most spectacular sunset views.",
    image: "/images/santorini.jpg",
  },
  {
    id: 3,
    destination: "Reykjavik",
    country: "Iceland",
    region: "Capital Region",
    matchPercent: 88,
    season: "Best in Winter",
    cost: 100000,
    description: "Discover the raw power of nature with cascading waterfalls, geothermal lagoons, and the dancing Aurora Borealis.",
    image: "/images/reykjavik.jpg",
  },
  {
    id: 4,
    destination: "Amalfi Coast",
    country: "Italy",
    region: "Salerno Province",
    matchPercent: 85,
    season: "Best in Autumn",
    cost: 140000,
    description: "A dramatic coastline of turquoise waters, lemon groves, and colorful villages clinging to rugged limestone cliffs.",
    image: "/images/amalfi.jpg",
  },
]

export default function RecommendationsPage() {
  const [activeFilter, setActiveFilter] = useState("top-matches")
  const [showMore, setShowMore] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <RecommendationsHeader />

      <main className="container mx-auto px-4 lg:px-6 py-6">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-full border transition-colors",
                activeFilter === filter.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-card-foreground border-border hover:border-primary/50"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinations.map((dest) => (
            <RecommendationCard
              key={dest.id}
              destination={dest.destination}
              country={dest.country}
              region={dest.region}
              matchPercent={dest.matchPercent}
              season={dest.season}
              cost={dest.cost}
              description={dest.description}
              image={dest.image}
            />
          ))}
        </div>

        {/* Show More Button */}
        <div className="flex justify-center mt-10">
          <Button
            variant="outline"
            className="px-8 py-5 text-base font-medium rounded-full border-border hover:bg-muted"
            onClick={() => setShowMore(!showMore)}
          >
            Show More Destinations
            <ChevronDown className={cn(
              "ml-2 h-4 w-4 transition-transform",
              showMore && "rotate-180"
            )} />
          </Button>
        </div>
      </main>
    </div>
  )
}
