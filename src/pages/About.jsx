import React, { useEffect, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollIndicator from '@/components/common/ScrollIndicator'
import { useTransition } from '@/components/transitions/TransitionContext'
import gsap from 'gsap'

function About() {
  const { isTransitioning } = useTransition()
  const characterRef = useRef(null)
  const contentCardRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    // Run entrance animations only after transition finishes
    if (!isTransitioning) {
      const tl = gsap.timeline()
      
      // Animate header and content card fade up
      tl.fromTo([headerRef.current, contentCardRef.current],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
      )

      // Character slides in
      tl.fromTo(characterRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      )
    }
  }, [isTransitioning])

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <header className="relative w-full py-12 md:py-16 bg-[#0D0E16] text-white px-6 sm:px-12 md:px-24 select-none">
        <div ref={headerRef} className="max-w-6xl mx-auto opacity-0">
          <div className="relative inline-block mb-3">
            <p className="text-[#4285F4] text-xs sm:text-sm font-bold tracking-widest uppercase">
              Get To Know Me
            </p>
            <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
              <path
                d="M 0 5 L 100 5"
                stroke="#4285F4"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
            ABOUT ME
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase">
            Computer Science Engineering Student & Full-Stack Developer
          </p>
        </div>
        <ScrollIndicator target="about-content" />
      </header>

      {/* Main Content Area */}
      <main id="about-content" className="max-w-6xl w-full mx-auto px-6 py-16 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left bio card */}
          <div 
            ref={contentCardRef}
            className="lg:col-span-7 bg-white border border-gray-100/60 p-8 md:p-10 rounded-[24px] shadow-sm opacity-0 relative overflow-hidden"
          >
            {/* Subtle tech grid background */}
            <svg className="absolute inset-0 w-full h-full text-purple-600/2 pointer-events-none z-0" fill="currentColor">
              <pattern id="about-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.7" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#about-grid)" />
            </svg>

            <div className="relative z-10">
              <div className="relative inline-block mb-3">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7]">
                  MY STORY
                </h3>
              </div>
              
              <h2 className="text-xl font-bold text-black mb-6">
                Passionate about engineering elegant, scalable code.
              </h2>
              
              <div className="text-sm text-gray-600 leading-relaxed space-y-4">
                <p>
                  I am Sohan P. Rai, a Computer Science Engineering student currently focusing on building high-performance, modern web applications. Specialized in the MERN stack (MongoDB, Express, React, Node.js), I love creating architectures that are both functionally reliable and visually rich.
                </p>
                <p>
                  My engineering philosophy focuses on clean layouts, premium animations, and zero-compromise responsive design. I constantly search for modern micro-interactions that elevate standard user experiences.
                </p>
                <p>
                  Beyond standard web application development, I'm actively expanding my knowledge base to include cloud computing, API optimization, and software development methodologies.
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2.5 mt-8">
                <span className="inline-flex items-center text-xs font-bold tracking-wide text-purple-700 bg-purple-50 border border-purple-100 rounded-full px-4 py-1.5">
                  ✓ React / Next.js
                </span>
                <span className="inline-flex items-center text-xs font-bold tracking-wide text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5">
                  ✓ Node.js / Express
                </span>
                <span className="inline-flex items-center text-xs font-bold tracking-wide text-green-700 bg-green-50 border border-green-100 rounded-full px-4 py-1.5">
                  ✓ MERN Stack Specialist
                </span>
              </div>
            </div>
          </div>

          {/* Right graphic/illustration container */}
          <div 
            ref={characterRef}
            className="lg:col-span-5 flex flex-col items-center justify-center relative py-6 opacity-0"
          >
            <div className="relative w-full max-w-[280px] flex flex-col items-center justify-center">
              {/* Soft shadow */}
              <div className="absolute bottom-1 w-[80%] h-4 bg-black/10 rounded-full blur-[6px] pointer-events-none z-0" />
              
              {/* Anime character standing */}
              <img
                src="/images/about/anime-developer.png"
                alt="Anime Developer Character"
                className="max-h-[380px] object-contain select-none pointer-events-none z-10"
              />
            </div>
            
            {/* Quick stats panel */}
            <div className="mt-8 bg-white border border-gray-100/60 p-5 rounded-[20px] shadow-sm w-full max-w-[280px] text-center">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Status</span>
              <span className="text-xs font-semibold text-gray-800">Open to Internship & Project Roles</span>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default About
