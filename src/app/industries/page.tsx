const industries = ["Startups", "Enterprises", "Agencies", "E-commerce"]

export default function Industries() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">Industries We Serve</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {industries.map(industry => (
          <div key={industry} className="border p-6 rounded">
            {industry}
          </div>
        ))}
      </div>
    </section>
  )
}
