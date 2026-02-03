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
          <div key={item.problem} className="border p-6 rounded-lg">
            <h3 className="font-semibold">{item.problem}</h3>
            <p className="text-gray-600 mt-2">{item.solution}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
