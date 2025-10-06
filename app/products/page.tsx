
"use client"
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '../../components/ProductCard'
import { Product } from '../../data/products'
import { useProducts } from '../../store/products'
import { useAuth } from '../../store/auth'

export default function ProductsPage() {
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const products = useProducts((s) => s.items)
  const load = useProducts((s) => s.load)
  const add = useProducts((s) => s.add)
  const remove = useProducts((s) => s.remove)
  const user = useAuth((s) => s.user)

  useEffect(() => {
    load()
  }, [load])

  // If category is provided in the URL (e.g. /products?category=Electronics) set it
  const search = useSearchParams()
  useEffect(() => {
    const c = search?.get ? search.get('category') : null
    if (c) setCategory(c)
  }, [search])

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

  let filtered: Product[] = products.filter((p) => (category === 'All' ? true : p.category === category))

  if (sort === 'price-asc') filtered = filtered.slice().sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') filtered = filtered.slice().sort((a, b) => b.price - a.price)

  // admin add product form state
  const [showAdd, setShowAdd] = useState(false)
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [categoryInput, setCategoryInput] = useState('')
  const [image, setImage] = useState('')

  function submitAdd(e: React.FormEvent) {
    e.preventDefault()
    const p: Product = {
      id: 'p' + Date.now(),
      title: title || 'Untitled',
      price: Number(price) || 0,
      category: categoryInput || 'Uncategorized',
      image: image || 'https://placehold.co/600x400?text=No+Image'
    }
    add(p)
    setShowAdd(false)
    setTitle('')
    setPrice('')
    setCategoryInput('')
    setImage('')
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex gap-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded px-3 py-2">
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded px-3 py-2">
            <option value="default">Sort</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          {user && user.email === 'admin@example.com' && (
            <button onClick={() => setShowAdd((s) => !s)} className="px-3 py-2 border rounded">{showAdd ? 'Cancel' : 'Add Product'}</button>
          )}
        </div>
      </div>

      {showAdd && user && user.email === 'admin@example.com' && (
        <form onSubmit={submitAdd} className="mb-6 bg-white p-4 rounded shadow">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="border rounded px-3 py-2" />
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="border rounded px-3 py-2" />
            <input value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)} placeholder="Category" className="border rounded px-3 py-2" />
            <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" className="border rounded px-3 py-2" />
          </div>
          <div className="mt-3">
            <button className="px-4 py-2 bg-green-600 text-white rounded">Create Product</button>
          </div>
        </form>
      )}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div key={p.id} className="relative">
            <ProductCard id={p.id} title={p.title} price={p.price} image={p.image} />
            {user && user.email === 'admin@example.com' && (
              <div className="absolute top-2 right-2">
                <button onClick={() => remove(p.id)} className="px-2 py-1 bg-red-600 text-white rounded">Remove</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
