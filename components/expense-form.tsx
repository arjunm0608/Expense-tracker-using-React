"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit3, X } from "lucide-react"
import type { Expense } from "./expense-tracker"
import { SmartCategorization } from "./smart-categorization"
import { CategoryManager, type Category } from "./category-manager"

interface ExpenseFormProps {
  onSubmit: (expense: Omit<Expense, "id" | "createdAt">) => void
  initialData?: Expense | null
  onCancel?: () => void
  categories: Category[]
  onCategoriesChange: (categories: Category[]) => void
}

export function ExpenseForm({ onSubmit, initialData, onCancel, categories, onCategoriesChange }: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    date: new Date().toISOString().split("T")[0],
    category: "",
    subcategory: "",
    description: "",
  })

  useEffect(() => {
    if (initialData) {
      const [category, subcategory] = initialData.category.includes(" > ")
        ? initialData.category.split(" > ")
        : [initialData.category, ""]

      setFormData({
        amount: initialData.amount.toString(),
        date: initialData.date,
        category,
        subcategory: subcategory || "",
        description: initialData.description,
      })
    } else {
      setFormData({
        amount: "",
        date: new Date().toISOString().split("T")[0],
        category: "",
        subcategory: "",
        description: "",
      })
    }
  }, [initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.amount || !formData.category) return

    const categoryString = formData.subcategory ? `${formData.category} > ${formData.subcategory}` : formData.category

    onSubmit({
      amount: Number.parseFloat(formData.amount),
      date: formData.date,
      category: categoryString,
      description: formData.description,
    })

    if (!initialData) {
      setFormData({
        amount: "",
        date: new Date().toISOString().split("T")[0],
        category: "",
        subcategory: "",
        description: "",
      })
    }
  }

  const handleCategorySuggestion = (suggestedCategory: string) => {
    setFormData((prev) => ({ ...prev, category: suggestedCategory, subcategory: "" }))
  }

  const selectedCategory = categories.find((cat) => cat.name === formData.category)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            {initialData ? (
              <>
                <Edit3 className="h-5 w-5 text-primary" />
                Edit Expense
              </>
            ) : (
              <>
                <Plus className="h-5 w-5 text-primary" />
                Add New Expense
              </>
            )}
          </CardTitle>
          <CategoryManager categories={categories} onCategoriesChange={onCategoriesChange} />
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-card-foreground">
              Amount (₹)
            </Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
              className="bg-background border-input"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-card-foreground">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
              className="bg-background border-input"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-card-foreground">
              Category
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value, subcategory: "" }))}
              required
            >
              <SelectTrigger className="bg-background border-input">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                      {category.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedCategory && selectedCategory.subcategories.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="subcategory" className="text-card-foreground">
                Subcategory (Optional)
              </Label>
              <Select
                value={formData.subcategory}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, subcategory: value }))}
              >
                <SelectTrigger className="bg-background border-input">
                  <SelectValue placeholder="Select subcategory" />
                </SelectTrigger>
                <SelectContent>
                  {selectedCategory.subcategories.map((subcategory) => (
                    <SelectItem key={subcategory} value={subcategory}>
                      {subcategory}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="description" className="text-card-foreground">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Optional description..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="bg-background border-input resize-none"
              rows={3}
            />
            <SmartCategorization description={formData.description} onSuggestion={handleCategorySuggestion} />
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              {initialData ? "Update Expense" : "Add Expense"}
            </Button>
            {initialData && onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="border-border hover:bg-secondary bg-transparent"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
