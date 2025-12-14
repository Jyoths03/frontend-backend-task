import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="fixed top-5 right-5 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 transition"
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
