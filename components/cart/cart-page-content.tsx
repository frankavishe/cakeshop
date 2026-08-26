"use client"

import Image from "next/image"
import Link from "next/link"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { QuantityStepper } from "@/components/cart/quantity-stepper"
import { useCart } from "@/context/cart-context"
import { formatPrice } from "@/lib/utils"

export default function CartPageContent() {
  const { items, subtotal, updateQty, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center gap-6 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Your cart is empty
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          Looks like you haven&apos;t added anything yet. Take a look at
          what&apos;s on the counter this week.
        </p>
        <Link href="/#menu">
          <Button size="lg">Browse the menu</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-16 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Your cart
      </h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <ul className="flex flex-col gap-6">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-5 rounded-2xl border border-border bg-card p-5"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-28 sm:w-28">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatPrice(item.price)} each
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeItem(item.id)}
                    className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <QuantityStepper
                    qty={item.qty}
                    onChange={(next) => updateQty(item.id, next)}
                  />
                  <span className="font-display text-lg font-semibold text-primary">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-2xl border border-border bg-secondary/40 p-6">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Order summary
          </h2>
          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium text-foreground">
              {formatPrice(subtotal)}
            </span>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
            <span>Total</span>
            <span className="font-display text-xl text-primary">
              {formatPrice(subtotal)}
            </span>
          </div>
          <Button
            size="lg"
            className="mt-6 w-full"
            onClick={() => alert("Checkout coming soon!")}
          >
            Checkout
          </Button>
          <Link
            href="/#menu"
            className="mt-4 block text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
