import type { Metadata } from "next"
import CartPageContent from "@/components/cart/cart-page-content"

export const metadata: Metadata = {
  title: "Your cart — Cakeshop",
  description: "Review the cakes and pastries in your cart before checkout.",
}

export default function CartPage() {
  return (
    <main className="pt-24 sm:pt-32">
      <CartPageContent />
    </main>
  )
}
