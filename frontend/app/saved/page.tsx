"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Heart, MapPin, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BottomNavigation } from "@/components/bottom-navigation"
import { cn } from "@/lib/utils"

const tabs = ["Destinations", "Itineraries", "Experiences"]

const savedDestinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    location: "Cyclades Islands",
    image: "/images/santorini.jpg",
    price: "From 85,000",
    savedDate: "Oct 15, 2024",
  },
  {
    id: 2,
    name: "Kyoto, Japan",
    location: "Honshu Island",
    image: "/images/kyoto.jpg",
    price: "From 75,000",
    savedDate: "Oct 12, 2024",
  },
  {
    id: 3,
    name: "Amalfi Coast, Italy",
    location: "Salerno Province",
    image: "/images/amalfi.jpg",
    price: "From 95,000",
    savedDate: "Oct 10, 2024",
  },
  {
    id: 4,
    name: "Bali, Indonesia",
    location: "Lesser Sunda Islands",
    image: "/images/bali.jpg",
    price: "From 45,000",
    savedDate: "Oct 8, 2024",
  },
]

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState("Destinations")
  const [savedItems, setSavedItems] = useState(savedDestinations)

  const handleRemove = (id: number) => {
    setSavedItems(savedItems.filter(item => item.id !== id))
  }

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
            <h1 className="text-xl font-bold">Saved</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{savedItems.length} items</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="px-4 py-6">
        {savedItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="mb-2 text-lg font-semibold">No saved items</h2>
            <p className="text-sm text-muted-foreground">Start exploring and save your favorite destinations!</p>
            <Link href="/recommendations">
              <Button className="mt-4">Explore Destinations</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedItems.map((item) => (
              <Card key={item.id} className="overflow-hidden border-0 bg-card shadow-sm">
                <CardContent className="p-0">
                  <div className="flex gap-4">
                    <div className="relative h-28 w-28 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      <button className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm">
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </button>
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-3 pr-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary">{item.price}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleRemove(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}
