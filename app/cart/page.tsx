"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '../../store/cart'
import OrderModal from '../../components/OrderModal'

export default function CartPage() {
  const items = useCart((s) => s.items)
  const increment = useCart((s) => s.increment)
  const decrement = useCart((s) => s.decrement)
  const removeItem = useCart((s) => s.removeItem)
  const total = useCart((s) => s.total)
  const [open, setOpen] = useState(false)
  const router = useRouter()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.id} className="flex items-center gap-4 bg-white p-4 rounded shadow">
              <img src={i.image} alt={i.title} className="w-24 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{i.title}</div>
                <div className="text-sm text-gray-600">${i.price.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => decrement(i.id)} disabled={i.quantity <= 1} className="px-2 py-1 border rounded disabled:opacity-50">-</button>
                <div className="px-3">{i.quantity}</div>
                <button onClick={() => increment(i.id)} className="px-2 py-1 border rounded">+</button>
              </div>
              <div className="ml-4 font-medium">${(i.price * i.quantity).toFixed(2)}</div>
              <button onClick={() => removeItem(i.id)} className="ml-4 text-sm text-red-600">Remove</button>
            </div>
          ))}

          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Total: ${total().toFixed(2)}</div>
            <div>
              <button onClick={() => router.push('/checkout')} className="px-4 py-2 bg-blue-600 text-white rounded">Checkout</button>
            </div>
          </div>
        </div>
      )}

      {open && <OrderModal onClose={() => setOpen(false)} />}
    </div>
  )
}
