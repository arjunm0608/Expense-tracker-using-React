"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, Check, X } from "lucide-react"

interface SmartCategorizationProps {
  description: string
  onSuggestion: (category: string) => void
}

const categoryKeywords: Record<string, string[]> = {
  "Food & Dining": [
    "restaurant",
    "food",
    "coffee",
    "lunch",
    "dinner",
    "breakfast",
    "pizza",
    "burger",
    "cafe",
    "starbucks",
    "mcdonalds",
  ],
  Transportation: ["gas", "fuel", "uber", "lyft", "taxi", "bus", "train", "parking", "metro", "subway"],
  Shopping: ["amazon", "target", "walmart", "store", "shop", "mall", "clothing", "shoes", "electronics"],
  Entertainment: ["movie", "cinema", "netflix", "spotify", "game", "concert", "theater", "streaming"],
  "Bills & Utilities": ["electric", "water", "internet", "phone", "cable", "utility", "bill", "insurance"],
  Healthcare: ["doctor", "hospital", "pharmacy", "medicine", "dental", "medical", "health"],
  Travel: ["hotel", "flight", "airbnb", "vacation", "trip", "airline", "booking"],
  Education: ["school", "university", "course", "book", "tuition", "education", "learning"],
}

export function SmartCategorization({ description, onSuggestion }: SmartCategorizationProps) {
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeCategoryFromDescription = (desc: string) => {
    if (!desc) return null

    const lowerDesc = desc.toLowerCase()

    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      for (const keyword of keywords) {
        if (lowerDesc.includes(keyword)) {
          return category
        }
      }
    }

    return null
  }

  const handleAnalyze = () => {
    setIsAnalyzing(true)

    // Simulate AI processing
    setTimeout(() => {
      const suggestedCategory = analyzeCategoryFromDescription(description)
      setSuggestion(suggestedCategory)
      setIsAnalyzing(false)
    }, 800)
  }

  const handleAcceptSuggestion = () => {
    if (suggestion) {
      onSuggestion(suggestion)
      setSuggestion(null)
    }
  }

  const handleRejectSuggestion = () => {
    setSuggestion(null)
  }

  if (!description.trim()) {
    return null
  }

  return (
    <div className="mt-2">
      {!suggestion && !isAnalyzing && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAnalyze}
          className="border-border hover:bg-secondary text-xs bg-transparent"
        >
          <Brain className="h-3 w-3 mr-1" />
          Suggest Category
        </Button>
      )}

      {isAnalyzing && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="animate-spin h-3 w-3 border border-primary border-t-transparent rounded-full" />
          Analyzing description...
        </div>
      )}

      {suggestion && (
        <div className="flex items-center gap-2 p-2 rounded-md bg-primary/5 border border-primary/20">
          <Brain className="h-3 w-3 text-primary" />
          <span className="text-xs text-foreground">AI suggests:</span>
          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">{suggestion}</Badge>
          <div className="flex gap-1 ml-auto">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleAcceptSuggestion}
              className="h-6 w-6 p-0 hover:bg-green-100 hover:text-green-700"
            >
              <Check className="h-3 w-3" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRejectSuggestion}
              className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-700"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
