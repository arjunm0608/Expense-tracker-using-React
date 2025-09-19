"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, AlertTriangle, Lightbulb, Sparkles } from "lucide-react"
import type { Expense } from "./expense-tracker"

interface AIInsightsProps {
  expenses: Expense[]
}

interface Insight {
  type: "warning" | "tip" | "prediction" | "trend"
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

export function AIInsights({ expenses }: AIInsightsProps) {
  const [insights, setInsights] = useState<Insight[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateInsights = () => {
    setIsGenerating(true)

    // Simulate AI processing delay
    setTimeout(() => {
      const newInsights: Insight[] = []

      if (expenses.length === 0) {
        setInsights([])
        setIsGenerating(false)
        return
      }

      // Analyze spending patterns
      const currentMonth = new Date().getMonth()
      const currentYear = new Date().getFullYear()

      const thisMonthExpenses = expenses.filter((expense) => {
        const expenseDate = new Date(expense.date)
        return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear
      })

      const lastMonthExpenses = expenses.filter((expense) => {
        const expenseDate = new Date(expense.date)
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1
        const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear
        return expenseDate.getMonth() === lastMonth && expenseDate.getFullYear() === lastMonthYear
      })

      const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)
      const lastMonthTotal = lastMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)

      // Category analysis
      const categoryTotals = expenses.reduce(
        (acc, expense) => {
          acc[expense.category] = (acc[expense.category] || 0) + expense.amount
          return acc
        },
        {} as Record<string, number>,
      )

      const sortedCategories = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)
      const topCategory = sortedCategories[0]

      // Generate insights based on patterns
      if (thisMonthTotal > lastMonthTotal * 1.2) {
        newInsights.push({
          type: "warning",
          title: "Spending Increase Alert",
          description: `Your spending this month is ${Math.round(((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100)}% higher than last month. Consider reviewing your recent purchases.`,
          icon: AlertTriangle,
        })
      }

      if (topCategory && topCategory[1] > thisMonthTotal * 0.4) {
        newInsights.push({
          type: "tip",
          title: "Category Concentration",
          description: `${Math.round((topCategory[1] / thisMonthTotal) * 100)}% of your spending is in ${topCategory[0]}. Consider setting a budget limit for this category.`,
          icon: Lightbulb,
        })
      }

      // Predict next month's spending
      const avgMonthlySpending =
        expenses.length > 0
          ? expenses.reduce((sum, expense) => sum + expense.amount, 0) /
            Math.max(1, new Set(expenses.map((e) => e.date.substring(0, 7))).size)
          : 0

      if (avgMonthlySpending > 0) {
        newInsights.push({
          type: "prediction",
          title: "Next Month Prediction",
          description: `Based on your spending patterns, you're likely to spend around $${Math.round(avgMonthlySpending)} next month.`,
          icon: TrendingUp,
        })
      }

      // Spending trend analysis
      if (expenses.length >= 5) {
        const recentExpenses = expenses.slice(0, 5)
        const avgRecentAmount = recentExpenses.reduce((sum, expense) => sum + expense.amount, 0) / 5
        const overallAvg = expenses.reduce((sum, expense) => sum + expense.amount, 0) / expenses.length

        if (avgRecentAmount < overallAvg * 0.8) {
          newInsights.push({
            type: "trend",
            title: "Positive Spending Trend",
            description: "Your recent expenses are lower than your average. Keep up the good financial discipline!",
            icon: Sparkles,
          })
        }
      }

      // Smart categorization suggestions
      const uncategorizedOrOther = expenses.filter((expense) => expense.category === "Other" || !expense.category)

      if (uncategorizedOrOther.length > 0) {
        newInsights.push({
          type: "tip",
          title: "Improve Categorization",
          description: `You have ${uncategorizedOrOther.length} expenses in "Other" category. Better categorization helps with budget tracking.`,
          icon: Brain,
        })
      }

      setInsights(newInsights)
      setIsGenerating(false)
    }, 1500)
  }

  useEffect(() => {
    if (expenses.length > 0) {
      generateInsights()
    }
  }, [expenses])

  const getInsightColor = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "tip":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "prediction":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      case "trend":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  if (expenses.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Brain className="h-5 w-5 text-primary" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Add some expenses to get AI-powered insights about your spending patterns.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Brain className="h-5 w-5 text-primary" />
            AI Insights
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={generateInsights}
            disabled={isGenerating}
            className="border-border hover:bg-secondary bg-transparent"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Refresh
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {insights.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-muted-foreground">
              No insights available yet. Add more expenses to get personalized recommendations.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className="flex items-start gap-3 p-4 rounded-lg border border-border bg-background">
                <div className="p-2 rounded-md bg-primary/10 flex-shrink-0">
                  <insight.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-foreground">{insight.title}</h4>
                    <Badge className={`${getInsightColor(insight.type)} border-0 text-xs`}>{insight.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground text-pretty">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
