"use client"

import { useWishlist } from '../../store/wishlist'
import { useCart } from '../../store/cart'
import { useAuth } from '../../store/auth'
import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function WishlistPage() {
  const items = useWishlist((s) => s.items)
  const clear = useWishlist((s) => s.clear)
  const toggle = useWishlist((s) => s.toggle)
  const addToCart = useCart((s) => s.addItem)
  const user = useAuth((s) => s.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push('/login')
  }, [user, router])

  if (!user) return null

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Wishlist</h1>
      {items.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <>
          <div className="mb-4">
            <button onClick={() => clear()} className="px-3 py-1 border rounded text-sm">Clear Wishlist</button>
          </div>
+          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((i) => (
            <div key={i.id} className="bg-white p-4 rounded shadow">
              <Link href={`/products/${i.id}`} className="block h-40 w-full mb-2 overflow-hidden rounded">
                <img src={i.image} alt={i.title} className="w-full h-full object-cover" />
              </Link>
              <div className="font-semibold">{i.title}</div>
              <div className="text-sm">${i.price.toFixed(2)}</div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                  onClick={() => {
                    // add the item to cart (cart.addItem expects item without quantity)
                    addToCart({ id: i.id, title: i.title, price: i.price, image: i.image })
                    // remove from wishlist by toggling
                    toggle(i)
                  }}
                >
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        </>
      )}
    </div>
  )
}
