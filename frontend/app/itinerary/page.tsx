"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Share2, Plus, PersonStanding } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ItineraryCard } from "@/components/itinerary-card"
import { BottomNavigation } from "@/components/bottom-navigation"
import { cn } from "@/lib/utils"

const days = ["Day 1", "Day 2", "Day 3", "Day 4"]

const itineraryData = {
  "Day 1": [
    {
      time: "09:00 AM",
      title: "Visit Fushimi Inari",
      location: "Kyoto, Japan",
      cost: "Est. ₹1,250",
      image: "/images/fushimi-inari.jpg",
    },
    {
      time: "12:30 PM",
      title: "Lunch at Nishiki Market",
      location: "Nakagyo Ward",
      cost: "Est. ₹2,100",
      image: "/images/nishiki-market.jpg",
    },
    {
      type: "walking",
      text: "15 min walk through Gion",
    },
    {
      time: "03:00 PM",
      title: "Gion District Walk",
      location: "Gion District",
      cost: "Free",
      image: "/images/gion-district.jpg",
    },
  ],
  "Day 2": [
    {
      time: "10:00 AM",
      title: "Kinkaku-ji Temple",
      location: "Kita Ward",
      cost: "Est. ₹350",
      image: "/images/kyoto.jpg",
    },
  ],
  "Day 3": [],
  "Day 4": [],
}

type ItineraryItem = 
  | { type?: undefined; time: string; title: string; location: string; cost: string; image: string }
  | { type: "walking"; text: string }

export default function ItineraryPage() {
  const [activeDay, setActiveDay] = useState("Day 1")

  const currentItinerary = itineraryData[activeDay as keyof typeof itineraryData] as ItineraryItem[]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-card">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Your Itinerary</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Day Tabs */}
        <div className="flex gap-2 px-4 pb-4">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                activeDay === day
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {day}
            </button>
          ))}
        </div>
      </header>

      {/* Timeline */}
      <main className="px-4 py-6">
        <div className="relative">
          {currentItinerary.map((item, index) => (
            <div key={index} className="relative flex gap-4">
              {/* Timeline Line & Dot */}
              <div className="flex flex-col items-center">
                {item.type === "walking" ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-muted bg-card">
                    <PersonStanding className="h-4 w-4 text-muted-foreground" />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-primary bg-card">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                )}
                {index < currentItinerary.length - 1 && (
                  <div className="w-0.5 flex-1 bg-border" style={{ minHeight: item.type === "walking" ? "20px" : "100px" }} />
                )}
              </div>

              {/* Content */}
              <div className={cn("flex-1", item.type === "walking" ? "pb-4" : "pb-6")}>
                {item.type === "walking" ? (
                  <p className="py-1 text-sm italic text-muted-foreground">{item.text}</p>
                ) : (
                  <ItineraryCard
                    time={item.time}
                    title={item.title}
                    location={item.location}
                    cost={item.cost}
                    image={item.image}
                  />
                )}
              </div>
            </div>
          ))}

          {currentItinerary.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No activities planned for this day yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Tap the + button to add activities.</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <Button
        size="icon"
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
