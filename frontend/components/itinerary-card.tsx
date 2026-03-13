import Image from "next/image"
import { MapPin, Wallet } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ItineraryCardProps {
  time: string
  title: string
  location: string
  cost: string
  image: string
}

export function ItineraryCard({ time, title, location, cost, image }: ItineraryCardProps) {
  return (
    <Card className="overflow-hidden border shadow-sm">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="flex-1 space-y-2">
            <p className="text-sm font-semibold text-primary">{time}</p>
            <h3 className="text-lg font-bold text-foreground leading-tight">{title}</h3>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wallet className="h-4 w-4" />
                <span>{cost}</span>
              </div>
            </div>
          </div>
          <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
