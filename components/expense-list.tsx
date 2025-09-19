"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit3, Trash2, Receipt } from "lucide-react"
import type { Expense } from "./expense-tracker"
import { InteractiveCard } from "./interactive-card"
import { cn } from "@/lib/utils"

interface ExpenseListProps {
  expenses: Expense[]
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  Transportation: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Shopping: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Entertainment: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  "Bills & Utilities": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Healthcare: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Travel: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  Education: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  Other: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  if (expenses.length === 0) {
    return (
      <InteractiveCard className="bg-card border-border" hoverScale={false}>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="animate-bounce">
            <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2">No expenses yet</h3>
          <p className="text-muted-foreground text-center text-pretty">
            Start tracking your expenses by adding your first entry using the form on the left.
          </p>
        </CardContent>
      </InteractiveCard>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <Receipt className="h-5 w-5 text-primary" />
          Recent Expenses ({expenses.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {expenses.map((expense, index) => (
            <div
              key={expense.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg border border-border bg-background",
                "hover:bg-secondary/50 hover:border-primary/20 hover:shadow-md",
                "transition-all duration-200 ease-out",
                "animate-in slide-in-from-top-2 fade-in-0",
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <Badge
                    className={cn(
                      categoryColors[expense.category.split(" > ")[0]] || categoryColors.Other,
                      "border-0 transition-transform duration-200 hover:scale-105",
                    )}
                  >
                    {expense.category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{formatDate(expense.date)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    {expense.description && (
                      <p className="text-sm text-foreground font-medium truncate mb-1">{expense.description}</p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-lg font-bold text-foreground">{formatCurrency(expense.amount)}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(expense)}
                  className={cn("h-8 w-8 p-0 hover:bg-secondary", "transition-all duration-200 hover:scale-110")}
                >
                  <Edit3 className="h-4 w-4" />
                  <span className="sr-only">Edit expense</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(expense.id)}
                  className={cn(
                    "h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive",
                    "transition-all duration-200 hover:scale-110",
                  )}
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Delete expense</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
