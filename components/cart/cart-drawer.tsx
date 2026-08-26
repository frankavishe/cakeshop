"use client"

import Image from "next/image"
import Link from "next/link"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { QuantityStepper } from "@/components/cart/quantity-stepper"
import { useCart } from "@/context/cart-context"
import { formatPrice } from "@/lib/utils"

export function CartDrawer() {
  const {
    items,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
  } = useCart()

  return (
    <Sheet open={isDrawerOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <p className="text-sm text-muted-foreground">
              Your cart is empty.
            </p>
            <Link href="/#menu" onClick={closeDrawer}>
              <Button variant="outline">Browse the menu</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-2">
              <ul className="flex flex-col gap-5">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium leading-tight text-foreground">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeItem(item.id)}
                          className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatPrice(item.price)}
                      </p>
                      <QuantityStepper
                        qty={item.qty}
                        onChange={(next) => updateQty(item.id, next)}
                        className="mt-1"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm font-medium">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-lg text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link href="/cart" onClick={closeDrawer}>
                <Button variant="outline" className="w-full">
                  View cart
                </Button>
              </Link>
              <Button
                className="w-full"
                onClick={() => alert("Checkout coming soon!")}
              >
                Checkout
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
