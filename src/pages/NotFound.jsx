import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mb-4">Page Not Found</p>
      <Link to="/" className="text-blue-600 underline">
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound
