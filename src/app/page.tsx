import CTA from "@/components/CTA"
import Link from "next/link"

export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">
      <h1 className="text-5xl font-bold max-w-4xl">
        We Solve Business Problems With Technology
      </h1>

      <p className="mt-6 text-lg text-gray-600 max-w-2xl">
        Not templates. Not guesswork. We design systems that
        actually move businesses forward.
      </p>

      {/* Buttons Section */}
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/problems"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
        >
          View Problem
        </Link>

        <Link
          href="/contact"
          className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-md hover:bg-blue-600 hover:text-white transition-colors"
        >
          Talk to an Expert
        </Link>
      </div>

      {/* CTA component (without extra duplicate button) */}
      <div className="mt-10">
        <CTA />
      </div>
    </section>
  )
}
