"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin, Calendar, Sparkles, IndianRupee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function HeroSection() {
  const [destination, setDestination] = useState("")
  const [duration, setDuration] = useState("7")
  const [budget, setBudget] = useState("5k")
  const [customBudget, setCustomBudget] = useState("")

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mountains.jpg"
          alt="Mountain landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-24">
        <div className="flex flex-col items-center text-center">
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
            Your next adventure,
            <br />
            <span className="italic text-primary">perfectly planned.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl text-pretty">
            Discover hidden gems and create unforgettable memories with our smart travel planner.
          </p>

          {/* Search Card */}
          <Card className="w-full max-w-4xl bg-card/95 backdrop-blur-sm shadow-xl">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {/* Destination */}
                <div className="space-y-2">
                  <Label htmlFor="destination" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Destination
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="destination"
                      placeholder="Where to?"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10 bg-muted border-0"
                    />
                  </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-2">
                  <Label htmlFor="budget" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Budget (INR)
                  </Label>
                  {budget === "custom" ? (
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="custom-budget"
                        type="number"
                        placeholder="Enter amount"
                        value={customBudget}
                        onChange={(e) => setCustomBudget(e.target.value)}
                        className="pl-10 bg-muted border-0"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setBudget("5k")
                          setCustomBudget("")
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <Select value={budget} onValueChange={setBudget}>
                      <SelectTrigger id="budget" className="bg-muted border-0">
                        <div className="flex items-center gap-2">
                          <IndianRupee className="h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select budget" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5k">Under 5,000</SelectItem>
                        <SelectItem value="10k">Under 10,000</SelectItem>
                        <SelectItem value="15k">Under 15,000</SelectItem>
                        <SelectItem value="25k">Under 25,000</SelectItem>
                        <SelectItem value="50k">Under 50,000</SelectItem>
                        <SelectItem value="custom">Custom Amount</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Duration (Days)
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="duration"
                      type="number"
                      min="1"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="pl-10 bg-muted border-0"
                    />
                  </div>
                </div>

                {/* Travel Style */}
                <div className="space-y-2">
                  <Label htmlFor="style" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Travel Style
                  </Label>
                  <Select defaultValue="relaxed">
                    <SelectTrigger id="style" className="bg-muted border-0">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Select style" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relaxed">Relaxed</SelectItem>
                      <SelectItem value="adventure">Adventure</SelectItem>
                      <SelectItem value="cultural">Cultural</SelectItem>
                      <SelectItem value="romantic">Romantic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <Button size="lg" className="w-full sm:w-auto min-w-[200px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Start Planning
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
