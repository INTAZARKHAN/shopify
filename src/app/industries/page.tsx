import Link from "next/link"

const industries = ["Startups", "Enterprises", "Agencies", "E-commerce"]

export default function Industries() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">Industries We Serve</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {industries.map(industry => (
          <Link
            key={industry}
            href={`/industries/${industry.toLowerCase()}`} // example route
            className="border p-6 rounded font-semibold text-lg text-gray-800 hover:text-black hover:scale-105 transition-transform"
          >
            {industry}
          </Link>
        ))}
      </div>
    </section>
  )
}
