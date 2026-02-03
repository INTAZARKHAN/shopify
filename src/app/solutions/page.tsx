import Link from "next/link"

const solutions = [
  {
    problem: "Manual operations slowing growth",
    solution: "Automation systems saving 40% time",
  },
  {
    problem: "Low customer trust online",
    solution: "Corporate-grade digital presence",
  },
  {
    problem: "Unscalable systems",
    solution: "Future-ready web architecture",
  },
]

export default function Solutions() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">Solutions</h2>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {solutions.map(item => (
          <Link
            key={item.problem}
            href={`/solutions/${item.problem.toLowerCase().replace(/\s+/g, "-")}`} // example route
            className="border p-6 rounded-lg hover:shadow-lg transition-shadow hover:scale-105"
          >
            <h3 className="font-semibold text-gray-800 text-lg">{item.problem}</h3>
            <p className="text-gray-600 mt-2">{item.solution}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
