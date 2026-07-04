import React, { useEffect, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollIndicator from '@/components/common/ScrollIndicator'
import { useTransition } from '@/components/transitions/TransitionContext'
import gsap from 'gsap'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

function Projects() {
  const { isTransitioning } = useTransition()
  const headerRef = useRef(null)
  const cardRefs = useRef([])
  cardRefs.current = []

  // Refs for the Currently Building Card animations
  const dottedRingRef = useRef(null)
  const logoRef = useRef(null)
  const messageRef = useRef(null)

  const addToCardRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el)
    }
  }

  const projectsData = [
    {
      title: 'HealthGuard AI',
      category: 'AI-Powered Healthcare Platform',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      desc: 'HealthGuard AI is an intelligent healthcare platform designed to analyze patient information and assist in identifying potential medical risks. The application combines modern web technologies with AI concepts to support better healthcare decision-making through a clean and responsive interface.',
      github: 'https://github.com/SohanPRai/HealthGuard-AI',
      demo: '', // Hide the Live Demo button if no deployment is available.
      illustration: (
        <svg viewBox="0 0 100 60" className="w-full h-full text-purple-600/10" fill="currentColor">
          <rect width="100%" height="60" fill="#f8fafc" />
          <rect x="10" y="10" width="80" height="40" rx="6" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="3,3" />
          <path d="M 20 30 Q 30 15 40 45 T 60 20 T 80 35" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="45" r="3.5" fill="#EA4335" />
          <circle cx="60" cy="20" r="3.5" fill="#4285F4" />
          <circle cx="70" cy="28" r="2.5" fill="#34A853" />
        </svg>
      )
    },
    {
      title: 'Community Hero AI',
      category: 'AI-Powered Civic Platform',
      tech: ['React', 'Node.js', 'Express.js', 'Firebase', 'Google Gemini AI'],
      desc: 'Community Hero AI is a complete full-stack AI-powered hyperlocal community issue reporting platform. Citizens can report issues such as potholes, garbage dumping, broken streetlights, water leakages, fallen trees, and other public infrastructure problems. The platform uses AI-assisted workflows to help verify, organize, and manage community reports efficiently.',
      github: 'https://github.com/SohanPRai/Vibe2ship',
      demo: '', // Do NOT display a Live Demo button because no deployment exists.
      illustration: (
        <svg viewBox="0 0 100 60" className="w-full h-full text-green-600/10" fill="currentColor">
          <rect width="100%" height="60" fill="#f8fafc" />
          <rect x="15" y="10" width="70" height="40" rx="5" fill="none" stroke="#34A853" strokeWidth="1.5" />
          <circle cx="50" cy="30" r="12" fill="none" stroke="#A855F7" strokeWidth="2" />
          <line x1="50" y1="18" x2="50" y2="42" stroke="#4285F4" strokeWidth="1.5" strokeDasharray="2,2" />
          <line x1="38" y1="30" x2="62" y2="30" stroke="#4285F4" strokeWidth="1.5" strokeDasharray="2,2" />
        </svg>
      )
    },
    {
      title: 'Portfolio Website',
      category: 'Personal Portfolio',
      tech: ['React', 'Tailwind CSS', 'GSAP', 'JavaScript', 'Vercel'],
      desc: 'A premium developer portfolio built from scratch using React and GSAP. The portfolio showcases my projects, education, achievements, and technical skills while featuring custom page transitions, responsive layouts, and modern UI animations.',
      github: 'https://github.com/SohanPRai/portfolio',
      demo: 'https://portfolio-sohanprais-projects.vercel.app/',
      illustration: (
        <svg viewBox="0 0 100 60" className="w-full h-full text-blue-600/10" fill="currentColor">
          <rect width="100%" height="60" fill="#f8fafc" />
          <rect x="8" y="8" width="84" height="44" rx="6" fill="none" stroke="#4285F4" strokeWidth="1.5" />
          <line x1="8" y1="20" x2="92" y2="20" stroke="#4285F4" strokeWidth="1" />
          <circle cx="14" cy="14" r="1.5" fill="#EA4335" />
          <circle cx="18" cy="14" r="1.5" fill="#FBBC05" />
          <circle cx="22" cy="14" r="1.5" fill="#34A853" />
          <path d="M 30 35 L 40 45 L 30 55" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="45" y1="57" x2="52" y2="33" stroke="#34A853" strokeWidth="2" strokeLinecap="round" />
          <path d="M 68 35 L 58 45 L 68 55" fill="none" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ]

  useEffect(() => {
    if (!isTransitioning) {
      const tl = gsap.timeline()

      // Header fade-in
      tl.fromTo(headerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
      )

      // Stagger project cards in
      tl.fromTo(cardRefs.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
        '-=0.2'
      )

      // Currently Building card: infinite dotted ring rotation
      const ringAnim = gsap.to(dottedRingRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      })

      // Currently Building card: slow float logo
      const logoAnim = gsap.to(logoRef.current, {
        y: -6,
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      })

      // Rotating messages every 5 seconds
      const messages = [
        'Next Project Loading...',
        'Currently Building...',
        'Always Learning...',
        'More Projects Coming Soon...'
      ]
      let currentMsgIdx = 0

      const interval = setInterval(() => {
        if (!messageRef.current) return
        gsap.to(messageRef.current, {
          opacity: 0,
          y: -5,
          duration: 0.4,
          onComplete: () => {
            if (!messageRef.current) return
            messageRef.current.innerText = messages[currentMsgIdx]
            currentMsgIdx = (currentMsgIdx + 1) % messages.length
            gsap.fromTo(messageRef.current,
              { opacity: 0, y: 5 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            )
          }
        })
      }, 5000)

      return () => {
        ringAnim.kill()
        logoAnim.kill()
        clearInterval(interval)
      }
    }
  }, [isTransitioning])

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <header className="relative w-full py-12 md:py-16 bg-[#0D0E16] text-white px-6 sm:px-12 md:px-24 select-none">
        <div ref={headerRef} className="max-w-6xl mx-auto opacity-0">
          <div className="relative inline-block mb-3">
            <p className="text-[#34A853] text-xs sm:text-sm font-bold tracking-widest uppercase">
              Projects Portfolio
            </p>
            <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
              <path
                d="M 0 5 L 100 5"
                stroke="#34A853"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
            PROJECTS
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase">
            A showcase of my recent full-stack applications and projects
          </p>
        </div>
        <ScrollIndicator target="projects-grid" />
      </header>

      {/* Main Content Area */}
      <main id="projects-grid" className="max-w-6xl w-full mx-auto px-6 py-16 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Render Active Project Cards */}
          {projectsData.map((project, index) => (
            <div
              key={index}
              ref={addToCardRefs}
              className="group bg-white border border-gray-100/60 rounded-[24px] shadow-sm hover:shadow-[0_15px_30px_rgba(168,85,247,0.1)] hover:border-purple-300 hover:-translate-y-2 transition-all duration-[300ms] flex flex-col overflow-hidden opacity-0"
            >
              {/* Graphic container */}
              <div className="w-full aspect-video border-b border-gray-100/50 relative overflow-hidden bg-slate-50 flex items-center justify-center">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                  {project.illustration}
                </div>
                <div className="absolute inset-0 bg-black/[0.01] group-hover:bg-black/[0.03] transition-colors duration-300" />
              </div>

              {/* Text content */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                  {project.category}
                </span>
                
                <h3 className="text-xl font-bold text-black mb-3 group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                  {project.desc}
                </p>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold tracking-wider text-purple-700 bg-purple-50 border border-purple-100/50 rounded-full px-2.5 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 hover:bg-white border border-gray-100 hover:border-purple-300 text-gray-700 hover:text-black rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-black hover:bg-purple-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-[0_4px_12px_rgba(168,85,247,0.35)] cursor-pointer"
                    >
                      <FaExternalLinkAlt size={11} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* 4th Card: Currently Building Roadmap Card */}
          <div
            ref={addToCardRefs}
            className="group bg-white border border-gray-100/60 rounded-[24px] shadow-sm hover:shadow-[0_15px_30px_rgba(168,85,247,0.1)] hover:border-purple-300 hover:-translate-y-2 transition-all duration-[300ms] flex flex-col overflow-hidden opacity-0"
          >
            {/* Visual Center with rotating dotted ring and floating logo */}
            <div className="w-full aspect-video border-b border-gray-100/50 relative overflow-hidden bg-slate-50 flex items-center justify-center select-none">
              
              {/* Rotating dotted circular ring */}
              <div ref={dottedRingRef} className="absolute flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-36 h-36">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="1.5"
                    strokeDasharray="4,5"
                    className="opacity-25"
                  />
                </svg>
              </div>

              {/* Floating Google </> Logo */}
              <div ref={logoRef} className="absolute flex items-center justify-center filter drop-shadow-[0_0_12px_rgba(168,85,247,0.15)]">
                <svg viewBox="0 0 100 100" className="w-20 h-20 overflow-visible">
                  {/* Left Bracket < (Blue) */}
                  <path
                    d="M 33 35 L 18 50 L 33 65"
                    fill="none"
                    stroke="#4285F4"
                    strokeWidth="7"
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
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  {/* Right Bracket > (Red) */}
                  <path
                    d="M 67 35 L 82 50 L 67 65"
                    fill="none"
                    stroke="#EA4335"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Content info details */}
            <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
              <div>
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100/50 rounded-full px-2.5 py-0.5 block w-fit mb-2.5 animate-pulse">
                  ROADMAP
                </span>

                <h3 className="text-xl font-bold text-black mb-3">
                  🚀 Currently Building
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  I enjoy exploring new technologies and continuously building projects that solve real-world problems.
                </p>

                {/* Categories bullet list with icons */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span className="flex-shrink-0">☁️</span>
                    <span>Cloud Computing</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span className="flex-shrink-0">🤖</span>
                    <span>Artificial Intelligence</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span className="flex-shrink-0">⚡</span>
                    <span>MERN Stack</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span className="flex-shrink-0">🔒</span>
                    <span>Cybersecurity</span>
                  </div>
                </div>
              </div>

              {/* Fading rotating message text */}
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-center min-h-[38px]">
                <span
                  ref={messageRef}
                  className="text-xs font-bold text-[#a855f7] tracking-wider select-none"
                >
                  Next Project Loading...
                </span>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Projects
