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

      <ol className="mt-10 space-y-4 text-lg text-gray-700">
        {steps.map(step => (
          <li key={step}>✔ {step}</li>
        ))}
      </ol>
    </section>
  )
}
