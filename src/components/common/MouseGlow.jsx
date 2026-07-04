import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

function MouseGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    // Disable automatically on tablets and mobile
    const isDesktop = () => window.innerWidth >= 1024
    if (!isDesktop()) return

    const glow = glowRef.current
    gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 })

    // Use GSAP quickTo for smooth cursor tracking
    const xTo = gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3.out' })

    const handleMouseMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      gsap.to(glow, { opacity: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
    }

    const handleMouseLeave = () => {
      gsap.to(glow, { opacity: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      className="hidden lg:block fixed top-0 left-0 w-[160px] h-[160px] rounded-full pointer-events-none z-[1] opacity-0 blur-[60px]"
      style={{
        background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(66,133,244,0.15) 70%, rgba(255,255,255,0) 100%)',
        mixBlendMode: 'screen'
      }}
    />
  )
}

export default MouseGlow
