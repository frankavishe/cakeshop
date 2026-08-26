export interface Product {
  id: string
  name: string
  desc: string
  price: number
  img: string
}

export const PRODUCTS: Product[] = [
  {
    id: "brown-butter-chocolate-layer",
    name: "Brown Butter Chocolate Layer",
    desc: "Dark chocolate sponge, brown-butter ganache, sea salt.",
    price: 62,
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "strawberry-rose-naked-cake",
    name: "Strawberry Rose Naked Cake",
    desc: "Vanilla bean sponge, mascarpone, seasonal strawberries.",
    price: 68,
    img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "citrus-olive-oil-cake",
    name: "Citrus Olive Oil Cake",
    desc: "Blood orange, Sicilian olive oil, honey glaze.",
    price: 54,
    img: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "morning-pastry-box",
    name: "Morning Pastry Box",
    desc: "Croissants, kouign-amann, seasonal fruit danishes.",
    price: 38,
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1200&auto=format&fit=crop",
  },
]
