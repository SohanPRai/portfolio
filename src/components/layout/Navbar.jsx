import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from '@/components/transitions/PageTransition'
import { useTransition } from '@/components/transitions/TransitionContext'
import { HiMenu, HiX } from 'react-icons/hi'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const { navigateWithTransition } = useTransition()

  const handleContactClick = (e) => {
    e.preventDefault()
    setIsOpen(false)
    if (location.pathname === '/') {
      const element = document.getElementById('contact')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      sessionStorage.setItem('scrollToContact', 'true')
      navigateWithTransition('/')
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Education', path: '/education' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills & Tools', path: '/skills' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '#contact' },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <nav
      className={`sticky top-0 w-full z-40 bg-white/85 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'shadow-md border-b border-gray-100/50 py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-lg font-black tracking-[0.25em] text-black hover:opacity-75 transition-opacity"
        >
          SPR
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            item.name === 'Contact' ? (
              <a
                key={item.name}
                href="#contact"
                onClick={handleContactClick}
                className="text-xs font-semibold tracking-widest uppercase transition-colors duration-255 text-gray-500 hover:text-black cursor-pointer"
              >
                Contact
              </a>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-255 ${
                  isActive(item.path)
                    ? 'text-[#4285F4]'
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                {item.name}
              </Link>
            )
          ))}
          
          {/* Resume Download Button */}
          <a
            href="/resume/Sohan_P_Rai_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full border border-black hover:bg-black hover:text-white transition-all duration-200"
          >
            Resume
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black hover:opacity-70 transition-opacity focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-6 px-6 animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              item.name === 'Contact' ? (
                <a
                  key={item.name}
                  href="#contact"
                  onClick={handleContactClick}
                  className="text-xs font-bold tracking-widest uppercase py-2 border-b border-gray-50 text-gray-500 hover:text-black cursor-pointer"
                >
                  Contact
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-xs font-bold tracking-widest uppercase py-2 border-b border-gray-50 transition-colors ${
                    isActive(item.path) ? 'text-[#4285F4]' : 'text-gray-500'
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
            <a
              href="/resume/Sohan_P_Rai_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold tracking-widest uppercase text-center py-2.5 rounded-full border border-black hover:bg-black hover:text-white transition-all duration-200 mt-2"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
