import create from 'zustand'

export type CartItem = {
  id: string
  title: string
  price: number
  image: string
  quantity: number
}

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  increment: (id: string) => void
  decrement: (id: string) => void
  clear: () => void
  total: () => number
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  addItem(item) {
    const items = get().items.slice()
    const idx = items.findIndex((i) => i.id === item.id)
    if (idx > -1) {
      items[idx].quantity += 1
    } else {
      items.push({ ...item, quantity: 1 })
    }
    set({ items })
  },
  removeItem(id) {
    set({ items: get().items.filter((i) => i.id !== id) })
  },
  increment(id) {
    const items = get().items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    set({ items })
  },
  decrement(id) {
    const items = get().items
      .map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))
      .filter(Boolean)
    set({ items })
  },
  clear() {
    set({ items: [] })
  },
  total() {
    return get().items.reduce((s, i) => s + i.price * i.quantity, 0)
  }
}))
