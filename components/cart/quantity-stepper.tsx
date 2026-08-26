"use client"

import { Minus, Plus } from "lucide-react"

interface QuantityStepperProps {
  qty: number
  onChange: (next: number) => void
  className?: string
}

export function QuantityStepper({ qty, onChange, className }: QuantityStepperProps) {
  return (
    <div
      className={`inline-flex items-center rounded-md border border-input ${className ?? ""}`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(qty - 1)}
        className="flex h-8 w-8 items-center justify-center text-foreground/70 transition-colors hover:text-foreground"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center text-sm font-medium tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(qty + 1)}
        className="flex h-8 w-8 items-center justify-center text-foreground/70 transition-colors hover:text-foreground"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
