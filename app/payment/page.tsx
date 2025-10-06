"use client"

import { useState } from 'react'
import { useCart } from '../../store/cart'

export default function PaymentPage() {
  const items = useCart((s) => s.items)
  const subtotal = useCart((s) => s.total)()

  const shipping = subtotal > 0 ? 5.0 : 0
  const taxRate = 0.07
  const tax = +(subtotal * taxRate).toFixed(2)
  const total = +(subtotal + shipping + tax).toFixed(2)

  const [cardNumber, setCardNumber] = useState('1234 5678 9012 3456')
  const [nameOnCard, setNameOnCard] = useState('John Doe')
  const [expiry, setExpiry] = useState('12/26')
  const [cvc, setCvc] = useState('123')

  function handlePay(e: React.FormEvent) {
    e.preventDefault()
    alert('Payment flow placeholder — implement payment gateway')
  }

  return (
    <div>
      <header className="bg-gray-900 text-white rounded-md mb-6">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center">
          <span className="text-lg font-bold">Unicart</span>
        </div>
      </header>

      <div className="flex items-center gap-4 mb-4">
        <a href="/checkout" className="text-sm text-gray-600 hover:underline">← Back to Checkout</a>
        <div>
          <h1 className="text-2xl font-bold">Payment</h1>
          <p className="text-sm text-gray-500">Complete your secure payment</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <main className="w-full lg:w-2/3 bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

          <form onSubmit={handlePay} className="space-y-4">
            <div className="flex items-center gap-3">
              <input id="cardRadio" name="method" type="radio" defaultChecked className="h-4 w-4" />
              <label htmlFor="cardRadio" className="text-sm font-medium">Credit / Debit Card</label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Card number</label>
              <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Cardholder name</label>
              <input value={nameOnCard} onChange={(e) => setNameOnCard(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Expiry (MM/YY)</label>
                <input value={expiry} onChange={(e) => setExpiry(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">CVV</label>
                <input value={cvc} onChange={(e) => setCvc(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Secure payment (SSL)</span>
              </div>

              <button type="submit" className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium shadow">Pay ${total.toFixed(2)}</button>
            </div>
          </form>
        </main>

        <aside className="w-full lg:w-1/3">
          <div className="bg-white rounded-2xl p-6 shadow-md sticky top-6">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

            <div className="text-sm text-gray-700 mb-4">
              <div className="font-medium">Shipping address</div>
              <div>Customer User</div>
              <div>hyd pragati nagar, hyderabad</div>
              <div>telangana 5350043, US</div>
            </div>

            <div className="divide-y divide-gray-100 max-h-48 overflow-auto mb-4">
              {items.length === 0 ? (
                <div className="py-4 text-sm text-gray-500">Your cart is empty.</div>
              ) : (
                items.map((it) => (
                  <div key={it.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <img src={it.image} alt={it.title} className="w-14 h-12 object-cover rounded-md" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate w-40">{it.title}</div>
                        <div className="text-xs text-gray-500">Qty: {it.quantity}</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium">${(it.price * it.quantity).toFixed(2)}</div>
                  </div>
                ))
              )}
            </div>

            <div className="text-sm space-y-2 border-t pt-4">
              <div className="flex justify-between">
                <div className="text-gray-600">Subtotal</div>
                <div className="font-medium">${subtotal.toFixed(2)}</div>
              </div>

              <div className="flex justify-between">
                <div className="text-gray-600">Shipping</div>
                <div className="font-medium">${shipping.toFixed(2)}</div>
              </div>

              <div className="flex justify-between">
                <div className="text-gray-600">Tax</div>
                <div className="font-medium">${tax.toFixed(2)}</div>
              </div>

              <div className="flex justify-between text-lg font-semibold pt-2">
                <div>Total</div>
                <div>${total.toFixed(2)}</div>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3 text-center">Secure checkout with SSL encryption</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
