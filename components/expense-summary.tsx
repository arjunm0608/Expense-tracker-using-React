"use client"

import { cn } from "@/lib/utils"

import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, IndianRupee, Calendar, PieChart } from "lucide-react"
import type { Expense } from "./expense-tracker"
import { InteractiveCard } from "./interactive-card"
import { AnimatedCounter } from "./animated-counter"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const thisMonthExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear
  })

  const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      const mainCategory = expense.category.split(" > ")[0]
      acc[mainCategory] = (acc[mainCategory] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]

  const averageExpense = expenses.length > 0 ? totalAmount / expenses.length : 0

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  const stats = [
    {
      title: "Total Expenses",
      value: totalAmount,
      icon: IndianRupee,
      description: `${expenses.length} transactions`,
      color: "text-blue-600",
    },
    {
      title: "This Month",
      value: thisMonthTotal,
      icon: Calendar,
      description: `${thisMonthExpenses.length} transactions`,
      color: "text-green-600",
    },
    {
      title: "Average Expense",
      value: averageExpense,
      icon: TrendingUp,
      description: "Per transaction",
      color: "text-purple-600",
    },
    {
      title: "Top Category",
      value: topCategory ? topCategory[1] : 0,
      icon: PieChart,
      description: topCategory ? topCategory[0] : "No expenses yet",
      color: "text-orange-600",
    },
  ]

  return (
    <InteractiveCard className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-card-foreground">Expense Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-200"
            >
              <div
                className={cn(
                  "p-2 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors duration-200",
                  "group-hover:scale-110 transform transition-transform duration-200",
                )}
              >
                <stat.icon className={cn("h-4 w-4", stat.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{stat.title}</p>
                <p className="text-lg font-bold text-foreground">
                  {stat.title === "Top Category" && topCategory ? (
                    topCategory[0]
                  ) : (
                    <AnimatedCounter value={stat.value} formatter={formatCurrency} duration={800} />
                  )}
                </p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </InteractiveCard>
  )
}
