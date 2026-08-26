"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"

export default function Navbar() {
  const { itemCount, openDrawer } = useCart()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-wide text-foreground"
        >
          Cakeshop
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/#menu"
            className="px-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground sm:px-3"
          >
            Menu
          </Link>

          <Button
            variant="ghost"
            size="icon"
            aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
            onClick={openDrawer}
            className="relative"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {itemCount}
              </span>
            )}
          </Button>
        </nav>
      </div>
    </header>
  )
}
