"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, CalendarDays, MoreVertical, Utensils, Building2, Plane, Ticket, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const tabs = ["Overview", "History", "Forecast"]

const expenseCategories = [
  { name: "Flights", percentage: 40, color: "bg-primary" },
  { name: "Hotels", percentage: 30, color: "bg-violet-500" },
  { name: "Food", percentage: 20, color: "bg-emerald-500" },
  { name: "Others", percentage: 10, color: "bg-muted-foreground" },
]

const recentExpenses = {
  "TODAY, OCT 24": [
    {
      id: 1,
      title: "Street Food Tour",
      category: "Food & Dining",
      amount: 3750,
      time: "12:30 PM",
      icon: Utensils,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      id: 2,
      title: "Grand Plaza Resort",
      category: "Accommodation",
      amount: 17500,
      time: "09:15 AM",
      icon: Building2,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
    },
  ],
  "YESTERDAY, OCT 23": [
    {
      id: 3,
      title: "Upgrade to Business",
      category: "Transport",
      amount: 12500,
      time: "04:45 PM",
      icon: Plane,
      iconBg: "bg-orange-100",
      iconColor: "text-primary",
    },
    {
      id: 4,
      title: "Museum Tickets",
      category: "Activities",
      amount: 2700,
      time: "11:00 AM",
      icon: Ticket,
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
    },
  ],
}

const totalBudget = 200000
const totalSpending = 153400
const remaining = totalBudget - totalSpending
const spendingPercentage = Math.round((totalSpending / totalBudget) * 100)

function DonutChart() {
  const radius = 80
  const strokeWidth = 24
  const normalizedRadius = radius - strokeWidth / 2
  const circumference = normalizedRadius * 2 * Math.PI

  let cumulativePercentage = 0

  return (
    <div className="relative flex items-center justify-center">
      <svg width={radius * 2} height={radius * 2} className="-rotate-90">
        {expenseCategories.map((category, index) => {
          const strokeDasharray = `${(category.percentage / 100) * circumference} ${circumference}`
          const strokeDashoffset = -((cumulativePercentage / 100) * circumference)
          cumulativePercentage += category.percentage

          const colors: Record<string, string> = {
            "bg-primary": "#e97451",
            "bg-violet-500": "#8b5cf6",
            "bg-emerald-500": "#10b981",
            "bg-muted-foreground": "#9ca3af",
          }

          return (
            <circle
              key={index}
              stroke={colors[category.color]}
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              strokeLinecap="round"
            />
          )
        })}
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xs font-medium uppercase tracking-wide text-primary">Remaining</span>
        <span className="text-2xl font-bold text-foreground">
          {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(remaining)}
        </span>
      </div>
    </div>
  )
}

export default function BudgetPage() {
  const [activeTab, setActiveTab] = useState("Overview")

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
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100">
                <CalendarDays className="h-4 w-4 text-primary" />
              </div>
              <h1 className="text-xl font-bold">Trip Budget</h1>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <CalendarDays className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6">
        {/* Total Spending */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-sm text-primary">Total Spending</p>
            <p className="text-4xl font-bold text-foreground">
              {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalSpending)}
            </p>
          </div>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {spendingPercentage}% of {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalBudget)}
          </span>
        </div>

        {/* Donut Chart */}
        <div className="mb-6 flex justify-center">
          <DonutChart />
        </div>

        {/* Legend */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          {expenseCategories.map((category) => (
            <div key={category.name} className="flex items-center gap-2">
              <div className={cn("h-3 w-3 rounded-full", category.color)} />
              <span className="text-sm text-muted-foreground">
                {category.name} ({category.percentage}%)
              </span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-4 border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative pb-3 text-sm font-medium transition-colors",
                activeTab === tab
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Recent Expenses */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Expenses</h2>
          <Link href="#" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80">
            View All
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {Object.entries(recentExpenses).map(([date, expenses]) => (
          <div key={date} className="mb-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {date}
            </p>
            <div className="space-y-3">
              {expenses.map((expense) => (
                <Card key={expense.id} className="border-0 bg-muted/50 shadow-none">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", expense.iconBg)}>
                      <expense.icon className={cn("h-5 w-5", expense.iconColor)} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{expense.title}</p>
                      <p className="text-sm text-muted-foreground">{expense.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        -{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(expense.amount)}
                      </p>
                      <p className="text-xs text-primary">{expense.time}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </main>

      {/* Bottom Navigation */}
      <BudgetBottomNav />
    </div>
  )
}

function BudgetBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card">
      <div className="flex items-center justify-around py-2">
        <Link href="/budget" className="flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium text-primary">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span>OVERVIEW</span>
        </Link>
        <Link href="/budget" className="flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span>BUDGET</span>
        </Link>
        <Link href="/report" className="flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>REPORT</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center gap-1 px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>PROFILE</span>
        </Link>
      </div>
    </nav>
  )
}
