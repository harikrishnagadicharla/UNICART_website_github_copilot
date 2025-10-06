"use client"

import { useState } from 'react'
import { useCart } from '../store/cart'

export default function OrderModal({ onClose }: { onClose: () => void }) {
  const items = useCart((s) => s.items)
  const total = useCart((s) => s.total)
  const clear = useCart((s) => s.clear)
  const [showPayment, setShowPayment] = useState(false)

  function placeOrder() {
    // Show payment details (mock)
    setShowPayment(true)
    // Normally you'd call an API here
  }

  function confirm() {
    clear()
    setShowPayment(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[90%] max-w-2xl p-6">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        {!showPayment ? (
          <div>
            <ul className="space-y-3 max-h-64 overflow-auto">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-3">
                  <img src={i.image} alt={i.title} className="w-16 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-semibold">{i.title}</div>
                    <div className="text-sm text-gray-600">{i.quantity} × ${i.price.toFixed(2)}</div>
                  </div>
                  <div className="font-medium">${(i.price * i.quantity).toFixed(2)}</div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-lg font-semibold">Total</div>
              <div className="text-lg font-bold">${total().toFixed(2)}</div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={placeOrder} className="px-4 py-2 bg-blue-600 text-white rounded">Place Order</button>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-semibold mb-2">Payment Details (Mock)</h3>
            <p className="text-sm text-gray-700">Card: **** **** **** 4242</p>
            <p className="text-sm text-gray-700">Amount: ${total().toFixed(2)}</p>
            <div className="mt-6 flex gap-2 justify-end">
              <button onClick={() => setShowPayment(false)} className="px-4 py-2 border rounded">Back</button>
              <button onClick={confirm} className="px-4 py-2 bg-green-600 text-white rounded">Confirm Payment</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
