"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Settings, Trash2 } from "lucide-react"

export interface Category {
  id: string
  name: string
  subcategories: string[]
  color: string
}

interface CategoryManagerProps {
  categories: Category[]
  onCategoriesChange: (categories: Category[]) => void
}

const defaultColors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"]

export function CategoryManager({ categories, onCategoriesChange }: CategoryManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [newCategory, setNewCategory] = useState({ name: "", color: defaultColors[0] })
  const [newSubcategory, setNewSubcategory] = useState("")
  const [selectedCategoryId, setSelectedCategoryId] = useState("")

  const addCategory = () => {
    if (!newCategory.name.trim()) return

    const category: Category = {
      id: crypto.randomUUID(),
      name: newCategory.name.trim(),
      subcategories: [],
      color: newCategory.color,
    }

    onCategoriesChange([...categories, category])
    setNewCategory({ name: "", color: defaultColors[0] })
  }

  const addSubcategory = () => {
    if (!newSubcategory.trim() || !selectedCategoryId) return

    const updatedCategories = categories.map((cat) =>
      cat.id === selectedCategoryId ? { ...cat, subcategories: [...cat.subcategories, newSubcategory.trim()] } : cat,
    )

    onCategoriesChange(updatedCategories)
    setNewSubcategory("")
  }

  const removeCategory = (categoryId: string) => {
    onCategoriesChange(categories.filter((cat) => cat.id !== categoryId))
  }

  const removeSubcategory = (categoryId: string, subcategory: string) => {
    const updatedCategories = categories.map((cat) =>
      cat.id === categoryId ? { ...cat, subcategories: cat.subcategories.filter((sub) => sub !== subcategory) } : cat,
    )

    onCategoriesChange(updatedCategories)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Settings className="h-4 w-4" />
          Manage Categories
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage Categories & Subcategories</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add New Category */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Add New Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Label htmlFor="category-name">Category Name</Label>
                  <Input
                    id="category-name"
                    placeholder="e.g., Food & Dining"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Color</Label>
                  <div className="flex gap-1 mt-1">
                    {defaultColors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        className={`w-8 h-8 rounded-full border-2 ${
                          newCategory.color === color ? "border-foreground" : "border-transparent"
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setNewCategory((prev) => ({ ...prev, color }))}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <Button onClick={addCategory} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </CardContent>
          </Card>

          {/* Add Subcategory */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Add Subcategory</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Label>Select Category</Label>
                  <Select value={selectedCategoryId} onValueChange={setSelectedCategoryId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                            {category.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <Label htmlFor="subcategory-name">Subcategory Name</Label>
                  <Input
                    id="subcategory-name"
                    placeholder="e.g., Restaurants"
                    value={newSubcategory}
                    onChange={(e) => setNewSubcategory(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={addSubcategory} className="w-full" disabled={!selectedCategoryId}>
                <Plus className="h-4 w-4 mr-2" />
                Add Subcategory
              </Button>
            </CardContent>
          </Card>

          {/* Existing Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Your Categories</h3>
            {categories.map((category) => (
              <Card key={category.id}>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCategory(category.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {category.subcategories.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Subcategories:</Label>
                      <div className="flex flex-wrap gap-1">
                        {category.subcategories.map((subcategory) => (
                          <Badge key={subcategory} variant="secondary" className="gap-1">
                            {subcategory}
                            <button
                              onClick={() => removeSubcategory(category.id, subcategory)}
                              className="ml-1 hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
