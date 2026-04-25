import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-card">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-primary">
          <Heart className="w-8 h-8" />
          Healio
        </Link>

        <div className="flex gap-6 items-center">
          <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/intake" className="text-gray-700 hover:text-primary transition-colors">
            Intake
          </Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-primary transition-colors">
            Dashboard
          </Link>
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  )
}
