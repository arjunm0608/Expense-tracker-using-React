"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface InteractiveCardProps {
  children: React.ReactNode
  className?: string
  hoverScale?: boolean
  clickEffect?: boolean
}

export function InteractiveCard({ children, className, hoverScale = true, clickEffect = true }: InteractiveCardProps) {
  const [isPressed, setIsPressed] = useState(false)

  return (
    <Card
      className={cn(
        "transition-all duration-200 ease-out cursor-pointer",
        hoverScale && "hover:scale-[1.02] hover:shadow-lg",
        clickEffect && isPressed && "scale-[0.98]",
        "hover:border-primary/20",
        className,
      )}
      onMouseDown={() => clickEffect && setIsPressed(true)}
      onMouseUp={() => clickEffect && setIsPressed(false)}
      onMouseLeave={() => clickEffect && setIsPressed(false)}
    >
      {children}
    </Card>
  )
}
