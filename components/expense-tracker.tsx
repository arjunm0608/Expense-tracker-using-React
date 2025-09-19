"use client"

import { useState } from "react"
import { ExpenseForm } from "./expense-form"
import { ExpenseList } from "./expense-list"
import { ExpenseSummary } from "./expense-summary"
import { ExpenseFilters } from "./expense-filters"
import { AIInsights } from "./ai-insights"
import { Dashboard } from "./dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Category } from "./category-manager"

export interface Expense {
  id: string
  amount: number
  date: string
  category: string
  description: string
  createdAt: Date
}

export interface FilterState {
  category: string
  dateRange: {
    from: string
    to: string
  }
}

const defaultCategories: Category[] = [
  {
    id: "1",
    name: "Food & Dining",
    subcategories: ["Restaurants", "Groceries", "Street Food", "Sweets"],
    color: "#ef4444",
  },
  { id: "2", name: "Transportation", subcategories: ["Auto/Taxi", "Bus", "Train", "Fuel", "Metro"], color: "#f97316" },
  { id: "3", name: "Shopping", subcategories: ["Clothing", "Electronics", "Books", "Gifts"], color: "#eab308" },
  {
    id: "4",
    name: "Bills & Utilities",
    subcategories: ["Electricity", "Water", "Internet", "Mobile", "Gas"],
    color: "#22c55e",
  },
  { id: "5", name: "Healthcare", subcategories: ["Doctor", "Medicines", "Lab Tests", "Insurance"], color: "#06b6d4" },
  { id: "6", name: "Entertainment", subcategories: ["Movies", "Games", "Sports", "Subscriptions"], color: "#3b82f6" },
  { id: "7", name: "Education", subcategories: ["Courses", "Books", "Fees", "Supplies"], color: "#8b5cf6" },
  { id: "8", name: "Other", subcategories: [], color: "#ec4899" },
]

export function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    dateRange: { from: "", to: "" },
  })
  const [categories, setCategories] = useState<Category[]>(defaultCategories)

  const addExpense = (expenseData: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const updateExpense = (id: string, expenseData: Omit<Expense, "id" | "createdAt">) => {
    setExpenses((prev) => prev.map((expense) => (expense.id === id ? { ...expense, ...expenseData } : expense)))
    setEditingExpense(null)
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const filteredExpenses = expenses.filter((expense) => {
    const categoryMatch = filters.category === "all" || expense.category.includes(filters.category)
    const dateMatch =
      (!filters.dateRange.from || expense.date >= filters.dateRange.from) &&
      (!filters.dateRange.to || expense.date <= filters.dateRange.to)
    return categoryMatch && dateMatch
  })

  return (
    <Tabs defaultValue="expenses" className="space-y-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="expenses">Manage Expenses</TabsTrigger>
        <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
      </TabsList>

      <TabsContent value="expenses">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form and Summary */}
          <div className="lg:col-span-1 space-y-6">
            <ExpenseForm
              onSubmit={editingExpense ? (data) => updateExpense(editingExpense.id, data) : addExpense}
              initialData={editingExpense}
              onCancel={() => setEditingExpense(null)}
              categories={categories}
              onCategoriesChange={setCategories}
            />
            <ExpenseSummary expenses={filteredExpenses} />
            <AIInsights expenses={filteredExpenses} />
          </div>

          {/* Right Column - Filters and List */}
          <div className="lg:col-span-2 space-y-6">
            <ExpenseFilters
              filters={filters}
              onFiltersChange={setFilters}
              expenses={expenses}
              categories={categories}
            />
            <ExpenseList expenses={filteredExpenses} onEdit={setEditingExpense} onDelete={deleteExpense} />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="dashboard">
        <Dashboard expenses={expenses} categories={categories} />
      </TabsContent>
    </Tabs>
  )
}
