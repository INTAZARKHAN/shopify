import Link from "next/link"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Solutions", href: "/solutions" },
  { name: "Process", href: "/process" },
  { name: "Industries", href: "/industries" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  return (
    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
      {navLinks.map(link => (
        <Link
          key={link.name}
          href={link.href}
          className="text-gray-600 hover:text-black transition"
        >
          {link.name}
        </Link>
      ))}

      {/* Strong CTA */}
      <Link
        href="/contact"
        className="ml-4 bg-black text-white px-4 py-2 rounded"
      >
        Get Strategy
      </Link>
    </nav>
  )
}
