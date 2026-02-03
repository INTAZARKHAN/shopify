// app/case-studies/page.tsx

import Link from "next/link"

const caseStudies = [
  {
    title: "AI Automation for E-commerce",
    description:
      "Built an AI-powered automation system that handled order processing, customer queries, and inventory updates, reducing manual workload by 70%.",
    tech: ["Next.js", "TypeScript", "AI Agents", "APIs"],
    result: "70% cost reduction & faster operations",
  },
  {
    title: "Agentic AI for Customer Support",
    description:
      "Designed autonomous AI agents that resolved customer issues without human intervention using decision trees and memory-based workflows.",
    tech: ["Agentic AI", "OpenAI", "Node.js"],
    result: "24/7 support with 90% accuracy",
  },
  {
    title: "Portfolio Automation Dashboard",
    description:
      "Created a smart dashboard to track GitHub projects, analytics, and deployments with real-time AI insights.",
    tech: ["Next.js", "Tailwind CSS", "AI Automation"],
    result: "Centralized project management",
  },
]

export default function CaseStudiesPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
        Case Studies
      </h1>

      {/* Intro */}
      <p className="mt-4 text-gray-600 max-w-3xl text-lg">
        Real-world projects where I applied <strong>AI Automation</strong> and{" "}
        <strong>Agentic AI</strong> to solve complex problems and deliver
        measurable results.
      </p>

      {/* Case Studies Grid */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study, index) => (
          <Link
            key={index}
            href={`/case-studies/${study.title
              .toLowerCase()
              .replace(/\s+/g, "-")}`} // example route
            className="rounded-2xl border p-6 hover:shadow-lg hover:scale-105 transition-transform"
          >
            <h3 className="text-xl font-semibold text-gray-900">
              {study.title}
            </h3>

            <p className="mt-3 text-gray-600">{study.description}</p>

            {/* Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-2">
              {study.tech.map((item, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Result */}
            <p className="mt-4 text-sm font-medium text-green-600">
              🚀 Result: {study.result}
            </p>
          </Link>
        ))}
      </div>
    </main>
  )
}
