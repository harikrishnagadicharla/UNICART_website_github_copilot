import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'Ecommerce App',
  description: 'A minimal ecommerce app scaffold'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
  <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
