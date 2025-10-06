"use client"

import Link from 'next/link'
import Image from 'next/image'
import { useProducts } from '../store/products'
import { useEffect } from 'react'

export default function HomePage() {
  const products = useProducts((s) => s.items)
  const load = useProducts((s) => s.load)

  useEffect(() => {
    load()
  }, [load])

  const featured = products.slice(0, 6)

  const categories = [
    { key: 'Electronics', label: 'Electronics' },
    { key: 'Books', label: 'Books' },
    { key: 'Fashion', label: 'Fashion' },
    { key: 'Groceries', label: 'Groceries' }
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-50 rounded mb-8 overflow-hidden">
        <div className="relative h-64 md:h-96 w-full">
          <Image src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80" alt="Unicart Hero" fill style={{ objectFit: 'cover' }} />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl md:text-6xl font-bold">Welcome to Unicart</h1>
            <p className="mt-2 text-lg md:text-xl max-w-lg">Shop the best products across electronics, fashion, books and groceries.</p>
            <div className="mt-4">
              <Link href="/products" className="px-4 py-2 bg-blue-600 rounded text-white">Shop Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 mb-8">
        <h2 className="text-2xl font-bold mb-4">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c) => (
            <Link key={c.key} href={`/products?category=${encodeURIComponent(c.key)}`} className="bg-white p-6 rounded shadow flex flex-col items-start hover:shadow-md">
              <div className="text-lg font-semibold">{c.label}</div>
              <div className="mt-2 text-sm text-gray-600">Explore {c.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container mx-auto px-4 mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-sm text-blue-600">View all</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((p) => {
            const hash = (() => { let h = 0; for (let i = 0; i < p.id.length; i++) h = (h << 5) - h + p.id.charCodeAt(i); return Math.abs(h) % 5 + 1 })()
            return (
            <div key={p.id} className="bg-white rounded shadow p-4">
              <Link href={`/products/${p.id}`} className="block h-48 mb-3 overflow-hidden rounded">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </Link>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-600">${p.price.toFixed(2)}</div>
              <div className="mt-2 text-xs text-green-600">OFFER {Math.floor(Math.random() * 30) + 5}% OFF</div>
              <div className="mt-1 text-yellow-400">{Array.from({ length: 5 }).map((_, i) => (<span key={i}>{i < hash ? '★' : '☆'}</span>))}</div>
            </div>
          )})}
        </div>
      </section>

      {/* Footer links (home-only) */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row md:justify-between gap-4">
          <div>
            <h3 className="font-bold">About Unicart</h3>
            <p className="text-sm text-gray-600 max-w-md">Unicart is a demo ecommerce site for sample products and features.</p>
          </div>
          <div className="flex gap-6">
              <Link href="/about" legacyBehavior><a target="_blank" rel="noopener noreferrer" className="text-sm">About</a></Link>
              <Link href="/contact" legacyBehavior><a target="_blank" rel="noopener noreferrer" className="text-sm">Contact</a></Link>
              <Link href="/help" legacyBehavior><a target="_blank" rel="noopener noreferrer" className="text-sm">Help</a></Link>
            </div>
        </div>
      </footer>
    </div>
  )
}
