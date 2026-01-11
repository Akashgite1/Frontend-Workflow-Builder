import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { registerUser } from "../utils/auth"

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleRegister = () => {
    registerUser(email, password)
    navigate("/workflow")
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-96 p-6 border rounded">
        <h2 className="text-xl font-bold mb-4">Register</h2>
        <input
          className="w-full mb-3 p-2 border"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-3 p-2 border"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleRegister}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  )
}

export default Register
