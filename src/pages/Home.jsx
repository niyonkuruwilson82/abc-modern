const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Welcome to ABC Company
        </h1>
        <p className="text-gray-600 mb-6">
          We build modern and scalable software solutions.
        </p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Home
