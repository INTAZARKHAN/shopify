"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Contact() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Example: after submission, navigate to thank you page
    router.push("/thank-you")
  }

  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">Start a Conversation</h2>

      <form className="mt-10 grid gap-4 max-w-lg" onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded"
          placeholder="Your Name"
          required
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          className="border p-3 rounded"
          placeholder="Email"
          required
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        >
          <option value="">What do you need?</option>
          <option value="website">Website</option>
          <option value="automation">Automation</option>
          <option value="ai">AI Solution</option>
        </select>

        <select
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        >
          <option value="">Budget Range</option>
          <option value="under-2k">Under $2k</option>
          <option value="2k-5k">$2k – $5k</option>
          <option value="5k-plus">$5k+</option>
        </select>

        <button
          type="submit"
          className="bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors"
        >
          Get Strategy Call
        </button>
      </form>
    </section>
  )
}
