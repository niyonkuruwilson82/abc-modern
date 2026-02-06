const Services = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-5 border rounded shadow">
          <h3 className="font-semibold mb-2">Web Development</h3>
          <p>Modern and responsive websites.</p>
        </div>

        <div className="p-5 border rounded shadow">
          <h3 className="font-semibold mb-2">Mobile Apps</h3>
          <p>Cross-platform mobile solutions.</p>
        </div>

        <div className="p-5 border rounded shadow">
          <h3 className="font-semibold mb-2">UI/UX Design</h3>
          <p>Clean and user-friendly interfaces.</p>
        </div>
      </div>
    </div>
  )
}

export default Services
