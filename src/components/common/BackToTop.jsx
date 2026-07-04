import React, { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-[999] p-3.5 bg-black hover:bg-[#a855f7] text-white rounded-full border border-gray-800 shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 cursor-pointer ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-5 pointer-events-none'
      }`}
      aria-label="Back to top"
    >
      <FiArrowUp size={18} />
    </button>
  )
}

export default BackToTop
