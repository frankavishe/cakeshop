"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react"
import type { Product } from "@/data/products"

const STORAGE_KEY = "cakeshop:cart"

export interface CartItem {
  id: string
  name: string
  price: number
  img: string
  qty: number
}

interface CartState {
  items: CartItem[]
  // Becomes true once the mount-time localStorage read has been applied to
  // state. The persist effect must not write until this flips, otherwise it
  // can flush the pre-hydration empty state and clobber saved data before
  // the hydrated items land (most visible under React 18 dev double-effects).
  hydrated: boolean
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; qty?: number }
  | { type: "REMOVE_ITEM"; id: string }
  | { type: "UPDATE_QTY"; id: string; qty: number }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; items: CartItem[] }

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (product: Product, qty?: number) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

const initialState: CartState = { items: [], hydrated: false }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const qty = action.qty ?? 1
      const existing = state.items.find((item) => item.id === action.product.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.product.id
              ? { ...item, qty: item.qty + qty }
              : item
          ),
        }
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: action.product.id,
            name: action.product.name,
            price: action.product.price,
            img: action.product.img,
            qty,
          },
        ],
      }
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      }
    case "UPDATE_QTY": {
      if (action.qty <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== action.id),
        }
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, qty: action.qty } : item
        ),
      }
    }
    case "CLEAR_CART":
      return { ...state, items: [] }
    case "HYDRATE":
      return { items: action.items, hydrated: true }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const [isDrawerOpen, setIsDrawerOpen] = useReducer(
    (_: boolean, next: boolean) => next,
    false
  )

  // Hydrate from localStorage once on mount (client-only — keeps SSR/first
  // client render identical, avoiding hydration mismatches). Always
  // dispatches HYDRATE — even with no/invalid stored data — so `hydrated`
  // flips to true exactly once and the persist effect below knows it's safe
  // to start writing.
  useEffect(() => {
    let items: CartItem[] = []
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) items = parsed
      }
    } catch {
      // Ignore malformed/unavailable storage — cart just starts empty.
    }
    dispatch({ type: "HYDRATE", items })
  }, [])

  // Persist on every change, but only once hydration has been applied —
  // otherwise this would flush the pre-hydration empty state and clobber
  // whatever was already saved before the HYDRATE dispatch above lands.
  useEffect(() => {
    if (!state.hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // Storage may be unavailable (private mode, quota) — safe to ignore.
    }
  }, [state.items, state.hydrated])

  const itemCount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.qty, 0),
    [state.items]
  )
  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.qty * item.price, 0),
    [state.items]
  )

  const value: CartContextValue = {
    items: state.items,
    itemCount,
    subtotal,
    addItem: (product, qty) => dispatch({ type: "ADD_ITEM", product, qty }),
    removeItem: (id) => dispatch({ type: "REMOVE_ITEM", id }),
    updateQty: (id, qty) => dispatch({ type: "UPDATE_QTY", id, qty }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return ctx
}
