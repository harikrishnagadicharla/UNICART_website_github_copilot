"use client"

import create from 'zustand'

type User = {
  email: string
  password: string
  name?: string
}

type AuthState = {
  user: User | null
  register: (u: User) => { ok: boolean; message?: string }
  login: (email: string, password: string) => { ok: boolean; message?: string }
  logout: () => void
}

const ADMIN_EMAIL = 'admin@example.com'

function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem('users')
    if (!raw) {
      const defaultUsers: User[] = [{ email: ADMIN_EMAIL, password: 'Admin@123', name: 'Admin' }]
      localStorage.setItem('users', JSON.stringify(defaultUsers))
      return defaultUsers
    }
    return JSON.parse(raw)
  } catch {
    return [{ email: ADMIN_EMAIL, password: 'Admin@123', name: 'Admin' }]
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem('users', JSON.stringify(users))
}

export const useAuth = create<AuthState>((set) => ({
  user: (typeof window !== 'undefined' && localStorage.getItem('auth_user')) ? JSON.parse(localStorage.getItem('auth_user') as string) : null,
  register(u) {
    if (u.email === ADMIN_EMAIL) return { ok: false, message: 'Cannot register admin email' }
    const users = loadUsers()
    if (users.find((x) => x.email === u.email)) return { ok: false, message: 'User already exists' }
    users.push(u)
    saveUsers(users)
    return { ok: true }
  },
  login(email, password) {
    const users = loadUsers()
    const user = users.find((u) => u.email === email && u.password === password)
    if (!user) return { ok: false, message: 'Invalid credentials' }
    localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user })
    return { ok: true }
  },
  logout() {
    localStorage.removeItem('auth_user')
    set({ user: null })
  }
}))
