"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../store/auth'

export default function ProfilePage() {
  const user = useAuth((s) => s.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push('/login')
  }, [user, router])

  if (!user) return null

  return (
    <div>
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="mt-4 bg-white p-4 rounded shadow max-w-md">
        <div><strong>Name:</strong> {user.name || '-'}</div>
        <div><strong>Email:</strong> {user.email}</div>
      </div>
    </div>
  )
}
