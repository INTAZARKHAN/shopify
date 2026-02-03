// pages/problems/page.tsx
import Link from "next/link"

const problems = [
  {
    title: "Inefficient Workflow",
    description: "We streamline processes with automation tools.",
    href: "/solutions#workflow", // Navigate to specific section
  },
  {
    title: "Poor Customer Engagement",
    description: "We design systems to improve user interactions and retention.",
    href: "/solutions#engagement",
  },
  {
    title: "Data Management Challenges",
    description: "We create smart databases and dashboards for easy decision-making.",
    href: "/solutions#data",
  },
]

export default function ProblemsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-28">
      <h1 className="text-4xl font-bold mb-6">
        Business Problems We Solve
      </h1>

      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Click on a problem to see how we solve it using technology.
      </p>

      {/* Problems List with Links */}
      <div className="grid md:grid-cols-3 gap-6">
        {problems.map((problem) => (
          <Link
            key={problem.title}
            href={problem.href}
            className="block p-6 border rounded-lg hover:shadow-lg transition-shadow hover:bg-blue-50"
          >
            <h2 className="text-xl font-semibold mb-2">{problem.title}</h2>
            <p className="text-gray-600">{problem.description}</p>
          </Link>
        ))}
      </div>

      {/* Back Button */}
      <div className="mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}
