import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

function ScrollIndicator({ target }) {
  const [show, setShow] = useState(true)
  const innerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(false)
      } else {
        setShow(true)
      }
    }
    window.addEventListener('scroll', handleScroll)

    const el = innerRef.current
    let anim
    if (el) {
      anim = gsap.fromTo(el,
        { y: 0, opacity: 1 },
        {
          y: 8,
          opacity: 0.65,
          duration: 1.5,
          yoyo: true,
          repeat: -1,
          ease: 'power1.inOut'
        }
      )
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (anim) anim.kill()
    }
  }, [])

  const handleClick = () => {
    if (!target) return
    const element = document.getElementById(target)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div
      className={`absolute bottom-7 md:bottom-9 left-1/2 -translate-x-1/2 z-10 select-none transition-opacity duration-300 ${
        show ? 'opacity-100 visible' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        ref={innerRef}
        onClick={handleClick}
        className="flex flex-col items-center gap-1.5 cursor-pointer text-white"
      >
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 6 9 L 12 15 L 18 9" />
        </svg>
        <span className="text-[7.5px] md:text-[9px] font-bold uppercase tracking-[0.25em] text-white">
          Scroll Down
        </span>
      </div>
    </div>
  )
}

export default ScrollIndicator
