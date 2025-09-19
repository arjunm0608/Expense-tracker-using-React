"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Filter, X } from "lucide-react"
import type { Expense, FilterState } from "./expense-tracker"

interface ExpenseFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  expenses: Expense[]
}

const categories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Travel",
  "Education",
  "Other",
]

export function ExpenseFilters({ filters, onFiltersChange, expenses }: ExpenseFiltersProps) {
  const clearFilters = () => {
    onFiltersChange({
      category: "all",
      dateRange: { from: "", to: "" },
    })
  }

  const hasActiveFilters = filters.category !== "all" || filters.dateRange.from || filters.dateRange.to

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Filter className="h-5 w-5 text-primary" />
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 hover:bg-secondary">
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category-filter" className="text-card-foreground">
              Category
            </Label>
            <Select
              value={filters.category}
              onValueChange={(value) => onFiltersChange({ ...filters, category: value })}
            >
              <SelectTrigger className="bg-background border-input">
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date-from" className="text-card-foreground">
              From Date
            </Label>
            <Input
              id="date-from"
              type="date"
              value={filters.dateRange.from}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, from: e.target.value },
                })
              }
              className="bg-background border-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date-to" className="text-card-foreground">
              To Date
            </Label>
            <Input
              id="date-to"
              type="date"
              value={filters.dateRange.to}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, to: e.target.value },
                })
              }
              className="bg-background border-input"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
