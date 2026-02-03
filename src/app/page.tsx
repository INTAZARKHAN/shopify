import CTA from "@/components/CTA"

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

      <CTA />
    </section>
  )
}
