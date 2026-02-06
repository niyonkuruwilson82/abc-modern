const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border px-3 py-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border px-3 py-2 rounded"
          rows="4"
        ></textarea>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact
