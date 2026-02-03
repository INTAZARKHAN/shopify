import Link from "next/link"

const steps = [
  "Discovery Call",
  "Business Analysis",
  "Strategy Proposal",
  "Development",
  "Long-Term Support",
]

export default function Process() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">How We Work</h2>

      <ol className="mt-10 space-y-4 text-lg">
        {steps.map(step => (
          <li key={step}>
            <Link
              href={`/process/${step.toLowerCase().replace(/\s+/g, "-")}`} // example route
              className="font-semibold text-gray-800 hover:text-black hover:scale-105 transition-transform flex items-center gap-2"
            >
              <span>✔</span>
              {step}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
