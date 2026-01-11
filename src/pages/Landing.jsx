import { Link } from "react-router-dom"

const Landing = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Workflow Builder</h1>
      <div className="space-x-4">
        <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded">
          Login
        </Link>
        <Link to="/register" className="px-4 py-2 bg-gray-800 text-white rounded">
          Register
        </Link>
      </div>
    </div>
  )
}

export default Landing
