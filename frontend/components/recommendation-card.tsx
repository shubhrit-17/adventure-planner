"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RecommendationCardProps {
  destination: string
  country: string
  region: string
  matchPercent: number
  season: string
  cost: number
  description: string
  image: string
}

export function RecommendationCard({
  destination,
  country,
  region,
  matchPercent,
  season,
  cost,
  description,
  image,
}: RecommendationCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  const getMatchColor = (percent: number) => {
    if (percent >= 90) return "bg-primary"
    if (percent >= 85) return "bg-primary/90"
    return "bg-primary/80"
  }

  const formatCost = (amount: number) => {
    return new Intl.NumberFormat("en-IN").format(amount)
  }

  return (
    <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={`${destination}, ${country}`}
          fill
          className="object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={cn(
            "px-2.5 py-1 text-xs font-semibold text-primary-foreground rounded-full",
            getMatchColor(matchPercent)
          )}>
            {matchPercent}% Match
          </span>
          <span className="px-2.5 py-1 text-xs font-medium bg-card text-card-foreground rounded-full">
            {season}
          </span>
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card",
            isFavorite && "text-red-500"
          )}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
          <span className="sr-only">Add to favorites</span>
        </Button>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h3 className="font-semibold text-lg text-card-foreground">
              {destination}, {country}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{region}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Est. Cost
            </span>
            <p className="text-lg font-bold text-primary">
              ₹{formatCost(cost)}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
