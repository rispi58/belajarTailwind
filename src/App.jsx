import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from "./pages/home.jsx";
import About from './pages/about.jsx';
import Contact from './pages/contact.jsx';

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 text-white rounded flex items-center justify-center font-bold">R</div>
          <div>
            <NavLink to="/" className="text-lg font-semibold text-gray-800">RispiTail</NavLink>
            <div className="text-xs text-gray-500">React + Tailwind</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-4">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <NavLink to="/login" className="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">Masuk</NavLink>
        </nav>

        {/* mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Open menu"
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>Contact</NavLink>
            <NavLink to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-white bg-blue-600" onClick={() => setOpen(false)}>Masuk</NavLink>
          </div>
        </div>
      )}
    </header>
  )
}

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* contoh route tambahan */}
            <Route path="/contact" element={<div>Contact page - tambahkan file jika diperlukan</div>} />
            <Route path="/login" element={<div>Login page - tambahkan file jika diperlukan</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
