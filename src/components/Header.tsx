import Image from "next/image"
import Navbar from "./Navbar"

export default function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand / Identity */}
        <div className="flex items-center gap-3">
          <Image
            src="/khan.jpg"
            alt="Company Owner"
            width={44}
            height={44}
            className="rounded-full"
          />
          <div>
            <p className="font-semibold leading-none">Intazar Solutions</p>
            <span className="text-xs text-gray-500">
              Business & AI Systems
            </span>
          </div>
        </div>

        <Navbar />
      </div>
    </header>
  )
}
