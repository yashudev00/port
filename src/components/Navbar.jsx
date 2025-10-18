import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  "px-3 py-2 rounded-lg text-sm font-medium " + (isActive ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-200")

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-zinc-200">
      <nav className="container-max flex items-center justify-between py-3">
        <a className="text-lg font-bold" href="/">MyPortfolio</a>
        <div className="flex gap-2">
          <NavLink to="/" className={linkClass} end>About</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/skills" className={linkClass}>Skills</NavLink>
          <NavLink to="/resume" className={linkClass}>Resume</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>
      </nav>
    </header>
  )
}
