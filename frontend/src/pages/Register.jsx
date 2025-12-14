import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>

        <input className="w-full mb-4 px-4 py-3 rounded-lg bg-black/30 border border-white/20" placeholder="Name" />
        <input className="w-full mb-4 px-4 py-3 rounded-lg bg-black/30 border border-white/20" placeholder="Email" />
        <input type="password" className="w-full mb-6 px-4 py-3 rounded-lg bg-black/30 border border-white/20" placeholder="Password" />

        <button className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 transition font-semibold">
          Register
        </button>

        <p className="text-center mt-4 text-sm opacity-80">
          Already have an account?{' '}
          <Link to="/" className="text-emerald-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}


