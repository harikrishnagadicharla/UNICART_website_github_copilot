"use client"

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useProducts } from '../../../store/products'
import { useWishlist } from '../../../store/wishlist'

export default function ProductDetail() {
  const params = useParams()
  const id = params?.id as string
  const products = useProducts((s) => s.items)
  const [product, setProduct] = useState<any>(null)
  const toggle = useWishlist((s) => s.toggle)
  const has = useWishlist((s) => s.has)

  useEffect(() => {
    const p = products.find((x) => x.id === id)
    setProduct(p || null)
  }, [id, products])

  if (!product) return <div>Product not found</div>

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      <div className="flex gap-6">
        <div className="w-1/2 h-96 relative">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover rounded" />
        </div>
        <div className="flex-1">
          <div className="text-lg font-semibold">${product.price.toFixed(2)}</div>
          <div className="mt-4">Category: {product.category}</div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => toggle(product)} className={`px-3 py-2 border rounded ${has(product.id) ? 'bg-red-600 text-white' : ''}`}>Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  )
}
