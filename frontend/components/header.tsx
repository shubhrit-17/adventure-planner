"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Menu, X, Globe, HelpCircle, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-card-foreground">AdventurePlanner</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/recommendations" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
              Explore
            </Link>
            <Link href="/itinerary" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
              Trips
            </Link>
            <Link href="/budget" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
              Budget
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-card-foreground">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Link href="/login">
              <Avatar className="h-9 w-9 border-2 border-primary cursor-pointer hover:opacity-80 transition-opacity">
                <AvatarImage src="/images/avatar.jpg" alt="User" />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">JD</AvatarFallback>
              </Avatar>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col gap-4">
              <Link href="/recommendations" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
                Explore
              </Link>
              <Link href="/itinerary" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
                Trips
              </Link>
              <Link href="/budget" className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors">
                Budget
              </Link>
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Search className="h-5 w-5" />
                </Button>
                <Link href="/login">
                  <Avatar className="h-9 w-9 border-2 border-primary cursor-pointer hover:opacity-80 transition-opacity">
                    <AvatarImage src="/images/avatar.jpg" alt="User" />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">JD</AvatarFallback>
                  </Avatar>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
