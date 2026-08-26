"use client"

import { Button, type ButtonProps } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import type { Product } from "@/data/products"

interface AddToCartButtonProps extends Omit<ButtonProps, "onClick"> {
  product: Product
}

export function AddToCartButton({
  product,
  children,
  ...props
}: AddToCartButtonProps) {
  const { addItem, openDrawer } = useCart()

  return (
    <Button
      onClick={() => {
        addItem(product)
        openDrawer()
      }}
      {...props}
    >
      {children ?? "Add to cart"}
    </Button>
  )
}
