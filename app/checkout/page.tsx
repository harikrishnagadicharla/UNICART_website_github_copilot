"use client"

import { useState } from 'react'
import { useCart } from '../../store/cart'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
	const items = useCart((s) => s.items)
	const subtotal = useCart((s) => s.total)()

		const [fullName, setFullName] = useState('')
		const [email, setEmail] = useState('')
		const [address, setAddress] = useState('')
		const [city, setCity] = useState('')
		const [stateVal, setStateVal] = useState('')
		const [zip, setZip] = useState('')
		const [country, setCountry] = useState('United States')
		const router = useRouter()

		const shipping = subtotal > 0 ? 5.0 : 0
		const taxRate = 0.07
		const tax = +(subtotal * taxRate).toFixed(2)
		const total = +(subtotal + shipping + tax).toFixed(2)

		function handleContinue() {
			// Navigate to the payment page
			router.push('/payment')
		}

		return (
			<div>
				<header className="bg-gray-900 text-white rounded-md mb-6">
					<div className="max-w-7xl mx-auto px-4 py-3 flex items-center">
						<span className="text-lg font-bold">Unicart</span>
					</div>
				</header>
				<h1 className="text-2xl font-bold mb-6">Checkout</h1>

				<div className="flex flex-col lg:flex-row gap-8">
					{/* Left: Shipping Form */}
					<section className="w-full lg:w-2/3 bg-white rounded-2xl p-6 shadow-md">
						<h2 className="text-lg font-semibold mb-4">Shipping Information</h2>

						<form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium mb-1">Full name</label>
									<input value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
								</div>

								<div>
									<label className="block text-sm font-medium mb-1">Email</label>
									<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
								</div>
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">Address</label>
								<input value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
								<div>
									<label className="block text-sm font-medium mb-1">City</label>
									<input value={city} onChange={(e) => setCity(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
								</div>
								<div>
									<label className="block text-sm font-medium mb-1">State</label>
									<input value={stateVal} onChange={(e) => setStateVal(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
								</div>
								<div>
									<label className="block text-sm font-medium mb-1">ZIP</label>
									<input value={zip} onChange={(e) => setZip(e.target.value)} required className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200" />
								</div>
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">Country</label>
								<select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-200">
									<option>United States</option>
									<option>Canada</option>
									<option>United Kingdom</option>
									<option>Australia</option>
									<option>Germany</option>
									<option>France</option>
									<option>India</option>
									<option>Other</option>
								</select>
							</div>

							<div className="flex items-center justify-between pt-4">
								<p className="text-xs text-gray-500">Secure checkout with SSL encryption</p>
								<button type="submit" className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium shadow">Continue to Payment</button>
							</div>
						</form>
					</section>

					{/* Right: Order Summary */}
					<aside className="w-full lg:w-1/3">
						<div className="bg-white rounded-2xl p-6 shadow-md sticky top-6">
							<h3 className="text-lg font-semibold mb-4">Order Summary</h3>

							<div className="divide-y divide-gray-100 max-h-64 overflow-auto mb-4">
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

							<button onClick={handleContinue} className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold shadow">Continue to Payment</button>

							<p className="text-xs text-gray-500 mt-3 text-center">Secure checkout with SSL encryption</p>
						</div>
					</aside>
				</div>

						{/* Navigation now goes to /payment; modal removed */}
			</div>
		)
	}
