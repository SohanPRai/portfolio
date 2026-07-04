import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

function Footer() {
  const footerRef = useRef(null)
  const logoRef = useRef(null)
  const headingRef = useRef(null)
  const paragraphRef = useRef(null)
  const socialsRef = useRef(null)
  const copyrightRef = useRef(null)

  useEffect(() => {
    // ScrollTrigger Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    })

    tl.fromTo(logoRef.current, 
      { scale: 0.85, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }
    )
    tl.fromTo(headingRef.current, 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 
      '-=0.35'
    )
    tl.fromTo(paragraphRef.current, 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 
      '-=0.35'
    )
    tl.fromTo(socialsRef.current.children, 
      { y: 15, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 
      '-=0.3'
    )
    tl.fromTo(copyrightRef.current, 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 
      '-=0.2'
    )

    // Subtle floating pulse on Logo
    const pulse = gsap.to(logoRef.current, {
      y: -4,
      scale: 0.98,
      duration: 2.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    })

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill()
      tl.kill()
      pulse.kill()
    }
  }, [])

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#0D0E16] text-gray-400 py-16 md:py-20 lg:py-24 border-t border-gray-900/60 relative overflow-hidden px-6 sm:px-12 select-none"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Google-colored SVG logo */}
        <div ref={logoRef} className="mb-6 filter drop-shadow-[0_0_10px_rgba(168,85,247,0.18)]">
          <svg viewBox="0 0 100 100" className="w-16 h-16 overflow-visible">
            {/* Left Bracket < (Blue) */}
            <path
              d="M 33 35 L 18 50 L 33 65"
              fill="none"
              stroke="#4285F4"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Slash / (Green) */}
            <line
              x1="45"
              y1="75"
              x2="55"
              y2="25"
              stroke="#34A853"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            {/* Right Bracket > (Red) */}
            <path
              d="M 67 35 L 82 50 L 67 65"
              fill="none"
              stroke="#EA4335"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Headings */}
        <h2
          ref={headingRef}
          className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4"
        >
          Thanks for visiting my portfolio.
        </h2>
        
        <p
          ref={paragraphRef}
          className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-lg mb-10"
        >
          I'm continuously learning, building, and improving as a Full-Stack Developer.
          <span className="block mt-1 font-semibold text-purple-400">Let's build something amazing together.</span>
        </p>

        {/* Social Buttons (stacked full-width on mobile, side-by-side on desktop) */}
        <div
          ref={socialsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md sm:max-w-none mb-14"
        >
          <a
            href="https://github.com/SohanPRai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3.5 bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2.5 cursor-pointer text-xs font-bold uppercase tracking-wider"
          >
            <FaGithub size={15} />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/sohan-p-rai-290a77327"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3.5 bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2.5 cursor-pointer text-xs font-bold uppercase tracking-wider"
          >
            <FaLinkedin size={15} />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:sohanprai12@gmail.com"
            className="w-full sm:w-auto px-5 py-3.5 bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2.5 cursor-pointer text-xs font-bold uppercase tracking-wider"
          >
            <FaEnvelope size={14} />
            <span>Email</span>
          </a>

          <a
            href="/resume/Sohan_P_Rai_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3.5 bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2.5 cursor-pointer text-xs font-bold uppercase tracking-wider"
          >
            <FaFilePdf size={14} />
            <span>Resume</span>
          </a>
        </div>

        {/* Bottom Copyright info */}
        <div
          ref={copyrightRef}
          className="w-full border-t border-gray-900/60 pt-8 flex flex-col gap-2 text-[10px] tracking-wider uppercase font-semibold text-gray-500"
        >
          <p>© {new Date().getFullYear()} Sohan P. Rai. All Rights Reserved.</p>
          <p>Built with React • GSAP • Tailwind CSS</p>
          <p className="text-[9px] text-gray-600">Made with ❤️ in India</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
