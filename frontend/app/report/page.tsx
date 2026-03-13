"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  Plane,
  Hotel,
  Utensils,
  Ticket,
  ShoppingBag,
  Car
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BottomNavigation } from "@/components/bottom-navigation"
import { cn } from "@/lib/utils"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

const monthlyData = [
  { month: "Jan", amount: 12500 },
  { month: "Feb", amount: 8200 },
  { month: "Mar", amount: 15800 },
  { month: "Apr", amount: 22400 },
  { month: "May", amount: 18600 },
  { month: "Jun", amount: 28900 },
]

const categoryBreakdown = [
  { name: "Flights", amount: 45000, percentage: 35, icon: Plane, color: "bg-primary" },
  { name: "Hotels", amount: 38000, percentage: 30, icon: Hotel, color: "bg-emerald-500" },
  { name: "Food", amount: 18500, percentage: 14, icon: Utensils, color: "bg-amber-500" },
  { name: "Activities", amount: 12800, percentage: 10, icon: Ticket, color: "bg-purple-500" },
  { name: "Shopping", amount: 8200, percentage: 6, icon: ShoppingBag, color: "bg-pink-500" },
  { name: "Transport", amount: 6500, percentage: 5, icon: Car, color: "bg-slate-500" },
]

const tripReports = [
  {
    name: "Kyoto, Japan",
    date: "Oct 2024",
    spent: 45200,
    budget: 50000,
    status: "under"
  },
  {
    name: "Bali, Indonesia",
    date: "Aug 2024",
    spent: 62500,
    budget: 55000,
    status: "over"
  },
  {
    name: "Paris, France",
    date: "Jun 2024",
    spent: 78900,
    budget: 80000,
    status: "under"
  },
]

export default function ReportPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("6M")
  const periods = ["1M", "3M", "6M", "1Y", "ALL"]

  const maxAmount = Math.max(...monthlyData.map(d => d.amount))
  const totalSpent = categoryBreakdown.reduce((sum, cat) => sum + cat.amount, 0)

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
            <h1 className="text-xl font-bold">Spending Report</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Download className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-0 bg-card shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Spent</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {totalSpent.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-emerald-500" />
                <span className="text-xs text-emerald-500">+12% vs last year</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 bg-card shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg per Trip</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {(totalSpent / 3).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingDown className="h-3 w-3 text-primary" />
                <span className="text-xs text-primary">-5% vs last year</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Spending Chart */}
        <Card className="border-0 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Spending Trend</CardTitle>
              <div className="flex gap-1">
                {periods.map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={cn(
                      "px-2 py-1 text-xs font-medium rounded-md transition-colors",
                      selectedPeriod === period
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyData}
                  margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    dy={10}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">
                                {payload[0].payload.month}
                              </span>
                              <span className="font-bold text-muted-foreground">
                                {payload[0].value?.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
                              </span>
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAmount)"
                    animationDuration={1500}
                    activeDot={{ r: 4, fill: "hsl(var(--primary))", stroke: "hsl(var(--background))", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="border-0 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryBreakdown.map((category) => (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-lg", category.color + "/10")}>
                      <category.icon className={cn("h-4 w-4", category.color.replace("bg-", "text-"))} />
                    </div>
                    <span className="font-medium text-sm">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">
                      {category.amount.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-xs text-muted-foreground">{category.percentage}%</p>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all", category.color)}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Trip Reports */}
        <Card className="border-0 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Trip Reports</CardTitle>
              <Link href="#" className="text-sm font-medium text-primary">
                View All
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {tripReports.map((trip) => {
              const percentage = Math.round((trip.spent / trip.budget) * 100)
              const isOver = trip.status === "over"

              return (
                <div key={trip.name} className="p-3 rounded-xl bg-muted/50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-sm">{trip.name}</p>
                      <p className="text-xs text-muted-foreground">{trip.date}</p>
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      isOver ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"
                    )}>
                      {isOver ? "Over Budget" : "Under Budget"}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">
                      {trip.spent.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })} / {trip.budget.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
                    </span>
                    <span className={cn(
                      "font-medium",
                      isOver ? "text-red-500" : "text-emerald-500"
                    )}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        isOver ? "bg-red-500" : "bg-emerald-500"
                      )}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Download Report Button */}
        <Button className="w-full gap-2">
          <Download className="h-4 w-4" />
          Download Full Report
        </Button>
      </main>

      <BottomNavigation />
    </div>
  )
}
