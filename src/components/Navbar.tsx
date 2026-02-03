"use client"
import Link from "next/link"
import { useState } from "react"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Solutions", href: "/solutions" },
  { name: "Process", href: "/process" },
  { name: "Industries", href: "/industries" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Problems", href: "/problems" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="bg-white border-b px-6 py-4 md:px-12 md:py-6">
      <div className="flex items-center justify-between">
        {/* Logo / Brand */}
        <h1 className="font-bold text-base md:text-lg text-gray-800 mr-12 md:mr-16">
          Intazar Solutions
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-bold">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-4 bg-blue-600 text-white px-4 py-2 rounded font-bold hover:bg-blue-700 transition-colors"
          >
            Get Strategy
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 font-bold"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 bg-gray-50 p-4 rounded shadow">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-800 font-bold hover:text-blue-600 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 bg-blue-600 text-white px-4 py-2 rounded text-center font-bold hover:bg-blue-700 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Get Strategy
          </Link>
        </div>
      )}
    </nav>
  )
}
