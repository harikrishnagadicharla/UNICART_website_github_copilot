"use client"

import create from 'zustand'

export type WishItem = {
  id: string
  title: string
  price: number
  image: string
}

type WishState = {
  items: WishItem[]
  toggle: (item: WishItem) => void
  has: (id: string) => boolean
  clear: () => void
}

const KEY = 'ecom_wishlist'

function load(): WishItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function save(items: WishItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items))
}

export const useWishlist = create<WishState>((set, get) => ({
  items: (typeof window !== 'undefined') ? load() : [],
  toggle(item) {
    const items = get().items.slice()
    const idx = items.findIndex((i) => i.id === item.id)
    if (idx > -1) items.splice(idx, 1)
    else items.push(item)
    save(items)
    set({ items })
  },
  has(id) {
    return get().items.some((i) => i.id === id)
  },
  clear() {
    save([])
    set({ items: [] })
  }
}))
