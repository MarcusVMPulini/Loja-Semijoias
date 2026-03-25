import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { products as catalog } from '../data/products'
import type { Product } from '../data/products'

export type CartLine = {
  product: Product
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  addItem: (product: Product, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeLine: (productId: string) => void
  clear: () => void
  itemCount: number
  subtotalInCents: number
}

const STORAGE_KEY = 'semijoias-cart'

const CartContext = createContext<CartContextValue | null>(null)

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as { productId: string; quantity: number }[]
    return parsed
      .map((row) => {
        const product = catalog.find((p) => p.id === row.productId)
        if (!product || row.quantity < 1) return null
        return { product, quantity: row.quantity }
      })
      .filter(Boolean) as CartLine[]
  } catch {
    return []
  }
}

function persistLines(lines: CartLine[]) {
  const payload = lines.map((l) => ({
    productId: l.product.id,
    quantity: l.quantity,
  }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])

  useEffect(() => {
    setLines(loadLines())
  }, [])

  useEffect(() => {
    persistLines(lines)
  }, [lines])

  const addItem = useCallback((product: Product, quantity = 1) => {
    setLines((prev) => {
      const q = Math.max(1, quantity)
      const idx = prev.findIndex((l) => l.product.id === product.id)
      if (idx === -1) return [...prev, { product, quantity: q }]
      const next = [...prev]
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + q,
      }
      return next
    })
  }, [])

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) {
      setLines((prev) => prev.filter((l) => l.product.id !== productId))
      return
    }
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === productId ? { ...l, quantity } : l,
      ),
    )
  }, [])

  const removeLine = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  )

  const subtotalInCents = useMemo(
    () =>
      lines.reduce(
        (sum, l) => sum + l.product.priceInCents * l.quantity,
        0,
      ),
    [lines],
  )

  const value = useMemo(
    () => ({
      lines,
      addItem,
      setQuantity,
      removeLine,
      clear,
      itemCount,
      subtotalInCents,
    }),
    [
      lines,
      addItem,
      setQuantity,
      removeLine,
      clear,
      itemCount,
      subtotalInCents,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
