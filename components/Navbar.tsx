"use client"

import Link from 'next/link'
import { useAuth } from '../store/auth'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const user = useAuth((s) => s.user)
  const logout = useAuth((s) => s.logout)
  const [mounted, setMounted] = useState(false)

  // Avoid rendering auth-dependent UI until after the component mounts.
  // This keeps the server-rendered HTML (no user) consistent with the
  // initial client render and prevents hydration text mismatches.
  useEffect(() => {
    setMounted(true)
  }, [])

  const showAuth = mounted && Boolean(user)

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">Unicart</Link>
        <nav>
          <ul className="flex gap-4 items-center">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/cart">Cart</Link></li>
            {showAuth && <li><Link href="/wishlist">Wishlist</Link></li>}
            {!showAuth ? (
              <li><Link href="/login">Login</Link></li>
            ) : (
              <>
                <li><Link href="/profile">Profile</Link></li>
                <li><button onClick={() => logout()} className="text-sm">Logout</button></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
