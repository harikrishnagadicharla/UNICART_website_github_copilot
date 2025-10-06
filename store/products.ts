"use client"

import create from 'zustand'
import { products as SEED, Product } from '../data/products'

type ProductsState = {
  items: Product[]
  add: (p: Product) => void
  remove: (id: string) => void
  load: () => void
}

const STORAGE_KEY = 'ecom_products'

function loadFromStorage(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
      return SEED.slice()
    }
    return JSON.parse(raw)
  } catch {
    return SEED.slice()
  }
}

function saveToStorage(items: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useProducts = create<ProductsState>((set) => ({
  items: [],
  add(p) {
    set((s) => {
      const items = [p, ...s.items]
      saveToStorage(items)
      return { items }
    })
  },
  remove(id) {
    set((s) => {
      const items = s.items.filter((x) => x.id !== id)
      saveToStorage(items)
      return { items }
    })
  },
  load() {
    const items = loadFromStorage()
    set({ items })
  }
}))
