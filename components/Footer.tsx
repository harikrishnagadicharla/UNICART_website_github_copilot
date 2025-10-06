import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="text-sm">© {new Date().getFullYear()} Ecommerce App</p>
      </div>
    </footer>
  )
}
