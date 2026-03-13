"use client"

import Link from "next/link"
import { 
  ArrowLeft, 
  Settings, 
  CreditCard, 
  Bell, 
  Globe, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  MapPin,
  Calendar,
  Wallet
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BottomNavigation } from "@/components/bottom-navigation"
import { cn } from "@/lib/utils"

const menuItems = [
  { icon: CreditCard, label: "Payment Methods", href: "#" },
  { icon: Bell, label: "Notifications", href: "#" },
  { icon: Globe, label: "Language & Region", href: "#" },
  { icon: HelpCircle, label: "Help & Support", href: "#" },
]

const stats = [
  { icon: MapPin, label: "Countries", value: "12" },
  { icon: Calendar, label: "Trips", value: "8" },
  { icon: Wallet, label: "Saved", value: "45K" },
]

export default function ProfilePage() {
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
            <h1 className="text-xl font-bold">Profile</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="px-4 py-6">
        {/* Profile Card */}
        <Card className="mb-6 border-0 bg-card shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" alt="Profile" />
                <AvatarFallback className="text-lg">JD</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">John Doe</h2>
                <p className="text-sm text-muted-foreground">john.doe@email.com</p>
                <p className="mt-1 text-xs text-primary">Premium Member</p>
              </div>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center rounded-xl bg-muted/50 p-3">
                  <stat.icon className="mb-1 h-5 w-5 text-primary" />
                  <span className="text-lg font-bold text-foreground">{stat.value}</span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <Link href="/budget">
            <Card className="border-0 bg-primary/10 shadow-none transition-colors hover:bg-primary/20">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Wallet className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Budget</p>
                  <p className="text-xs text-muted-foreground">Track expenses</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/itinerary">
            <Card className="border-0 bg-emerald-500/10 shadow-none transition-colors hover:bg-emerald-500/20">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
                  <Calendar className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Trips</p>
                  <p className="text-xs text-muted-foreground">View itinerary</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Menu Items */}
        <Card className="mb-6 border-0 bg-card shadow-sm">
          <CardContent className="p-0">
            {menuItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-4 py-4 transition-colors hover:bg-muted/50",
                  index !== menuItems.length - 1 && "border-b"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Logout */}
        <Link href="/login">
          <Button variant="outline" className="w-full gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
            <LogOut className="h-4 w-4" />
            Log Out
          </Button>
        </Link>
      </main>

      <BottomNavigation />
    </div>
  )
}
