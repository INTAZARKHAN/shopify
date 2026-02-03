import Link from "next/link"

export default function CTA() {
  return (
    <div className="mt-10 flex flex-col sm:flex-row gap-4">
      <Link
        href="/contact"
        className="bg-black text-white px-6 py-3 rounded text-center"
      >
        Talk to an Expert
      </Link>

      <Link
        href="/solutions"
        className="border px-6 py-3 rounded text-center"
      >
        View Solutions
      </Link>
    </div>
  )
}
