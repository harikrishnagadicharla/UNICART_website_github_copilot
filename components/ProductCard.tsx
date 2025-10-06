"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '../store/cart'
import { useWishlist } from '../store/wishlist'
import { useState } from 'react'

type Props = {
  id: string
  title: string
  price: number
  image: string
}

export default function ProductCard({ id, title, price, image }: Props) {
  const addItem = useCart((s) => s.addItem)
  const toggle = useWishlist((s) => s.toggle)
  const has = useWishlist((s) => s.has)
  // deterministic rating based on id to avoid hydration issues
  function deterministicRating(id: string) {
    let h = 0
    for (let i = 0; i < id.length; i++) h = (h << 5) - h + id.charCodeAt(i)
    const r = Math.abs(h) % 5 + 1
    return r
  }
  const [rating] = useState(deterministicRating(id))

  const isWished = has(id)

  function onShare() {
    try {
      const url = typeof window !== 'undefined' ? window.location.href : ''
      const text = `${title} - $${price.toFixed(2)}\n${url}`
      if ((navigator as any).share) {
        ;(navigator as any).share({ title, text })
      } else {
        // fallback: copy to clipboard
        navigator.clipboard?.writeText(text)
        alert('Product details copied to clipboard')
      }
    } catch (e) {
      // ignore
    }
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
      <Link href={`/products/${id}`} className="relative w-full block h-64">
        <Image src={image} alt={title} fill style={{ objectFit: 'cover' }} />
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-lg">{title}</h3>
          <div className="flex items-center gap-2">
            <button onClick={onShare} title="Share" className="p-1 rounded hover:bg-gray-100">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button onClick={() => toggle({ id, title, price, image })} title="Wishlist" className={`p-1 rounded hover:bg-gray-100`}> 
              {isWished ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="red" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-6.716-4.35-9.244-7.06C-0.077 11.807 1.1 7 5 7c2.21 0 3.212 1.46 4.244 2.734C10.788 8.46 11.79 7 14 7c3.9 0 5.077 4.807 2.244 6.94C18.716 16.65 12 21 12 21z"/></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="#374151" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-6.716-4.35-9.244-7.06C-0.077 11.807 1.1 7 5 7c2.21 0 3.212 1.46 4.244 2.734C10.788 8.46 11.79 7 14 7c3.9 0 5.077 4.807 2.244 6.94C18.716 16.65 12 21 12 21z" stroke="#374151" strokeWidth="1"/></svg>
              )}
            </button>
          </div>
        </div>

        <div className="mt-2 text-gray-700 font-medium">${price.toFixed(2)}</div>

        <div className="mt-2 flex items-center gap-1 text-yellow-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < rating ? '#f59e0b' : 'none'} stroke="#f59e0b" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.788 1.402 8.178L12 18.896 4.664 23.176l1.402-8.178L.132 9.21l8.2-1.192L12 .587z"/></svg>
          ))}
        </div>

        <div className="mt-4">
          <button onClick={() => addItem({ id, title, price, image })} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
