export default function Contact() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold">Start a Conversation</h2>

      <form className="mt-10 grid gap-4 max-w-lg">
        <input className="border p-3 rounded" placeholder="Your Name" />
        <input className="border p-3 rounded" placeholder="Email" />

        <select className="border p-3 rounded">
          <option>What do you need?</option>
          <option>Website</option>
          <option>Automation</option>
          <option>AI Solution</option>
        </select>

        <select className="border p-3 rounded">
          <option>Budget Range</option>
          <option>Under $2k</option>
          <option>$2k – $5k</option>
          <option>$5k+</option>
        </select>

        <button className="bg-black text-white py-3 rounded">
          Get Strategy Call
        </button>
      </form>
    </section>
  )
}
