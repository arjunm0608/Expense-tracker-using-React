"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FloatingActionButtonProps {
  onAddExpense: () => void
  className?: string
}

export function FloatingActionButton({ onAddExpense, className }: FloatingActionButtonProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className={cn("fixed bottom-6 right-6 z-50", className)}>
      <Button
        size="lg"
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-all duration-300 ease-out",
          "hover:scale-110 hover:shadow-xl",
          "bg-primary hover:bg-primary/90",
          isExpanded && "rotate-45",
        )}
        onClick={() => {
          setIsExpanded(!isExpanded)
          if (!isExpanded) {
            onAddExpense()
          }
        }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        {isExpanded ? (
          <X className="h-6 w-6 transition-transform duration-200" />
        ) : (
          <Plus className="h-6 w-6 transition-transform duration-200" />
        )}
      </Button>
    </div>
  )
}
