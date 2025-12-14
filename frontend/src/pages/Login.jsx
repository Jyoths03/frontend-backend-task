import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Login() {
  const [loading, setLoading] = useState(false)

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">Welcome Back</h1>

        <input
          className="w-full mb-4 px-4 py-3 rounded-lg bg-black/30 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Email"
        />

        <input
          type="password"
          className="w-full mb-6 px-4 py-3 rounded-lg bg-black/30 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Password"
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition font-semibold flex justify-center"
        >
          {loading ? (
            <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            'Login'
          )}
        </button>

        <p className="text-center mt-4 text-sm opacity-80">
          Don’t have an account?{' '}
          <Link to="/register" className="text-indigo-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}

