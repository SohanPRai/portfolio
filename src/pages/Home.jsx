import React, { useEffect, useRef } from 'react'
import { useTransitionNavigate } from '@/components/transitions/useTransitionNavigate'
import gsap from 'gsap'
import { FiGithub, FiLinkedin, FiMail, FiFileText } from 'react-icons/fi'
import { FaReact, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa'
import { SiNextdotjs, SiMongodb, SiJavascript, SiTailwindcss } from 'react-icons/si'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { playHeroAnimation } from '@/animations/heroAnimation'
import { initScrollAnimations, initHeadingAccents, initTechStackAnimation } from '@/animations/scrollAnimation'
import ScrollIndicator from '@/components/common/ScrollIndicator'

function Home() {
  const navigate = useTransitionNavigate()

  // Refs for Hero section text components and underlines
  const hiRef = useRef(null)
  const hiUnderlineRef = useRef(null)
  const nameRef = useRef(null)
  const sub1Ref = useRef(null)
  const sub1UnderlineRef = useRef(null)
  const sub2Ref = useRef(null)
  const sub2UnderlineRef = useRef(null)
  const descRef = useRef(null)

  const heroButtonRefs = useRef([])
  heroButtonRefs.current = []

  const heroSocialRefs = useRef([])
  heroSocialRefs.current = []

  // Collect heading accent paths for ScrollTrigger
  const headingRefs = useRef([])
  headingRefs.current = []

  // Collect cards for ScrollTrigger
  const cardRefs = useRef([])
  cardRefs.current = []

  // Refs for tech stack cards
  const techStackContainerRef = useRef(null)
  const techCardRefs = useRef([])
  techCardRefs.current = []

  // Refs for contact cards
  const contactCardRefs = useRef([])
  contactCardRefs.current = []

  const addToHeroButtons = (el) => {
    if (el && !heroButtonRefs.current.includes(el)) {
      heroButtonRefs.current.push(el)
    }
  }

  const addToHeroSocials = (el) => {
    if (el && !heroSocialRefs.current.includes(el)) {
      heroSocialRefs.current.push(el)
    }
  }

  const addToCardRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el)
    }
  }

  const addToHeadingRefs = (el) => {
    if (el && !headingRefs.current.includes(el)) {
      headingRefs.current.push(el)
    }
  }

  const addToTechCardRefs = (el) => {
    if (el && !techCardRefs.current.includes(el)) {
      techCardRefs.current.push(el)
    }
  }

  const addToContactCardRefs = (el) => {
    if (el && !contactCardRefs.current.includes(el)) {
      contactCardRefs.current.push(el)
    }
  }

  useEffect(() => {
    // 1. Trigger Hero entrance sequence
    playHeroAnimation({
      hiElement: hiRef.current,
      nameElement: nameRef.current,
      sub1Element: sub1Ref.current,
      sub2Element: sub2Ref.current,
      descElement: descRef.current,
      buttons: heroButtonRefs.current,
      socials: heroSocialRefs.current,
      hiUnderline: hiUnderlineRef.current,
      sub1Underline: sub1UnderlineRef.current,
      sub2Underline: sub2UnderlineRef.current
    })

    // 2. Trigger ScrollTrigger card animations
    if (cardRefs.current.length > 0) {
      initScrollAnimations(cardRefs.current)
    }

    // 3. Trigger SVG accents line drawing animations
    if (headingRefs.current.length > 0) {
      initHeadingAccents(headingRefs.current.map((path) => ({ trigger: path, path })))
    }

    // 4. Trigger Staggered Tech Stack cards scroll animation
    if (techCardRefs.current.length > 0 && techStackContainerRef.current) {
      initTechStackAnimation(techCardRefs.current, techStackContainerRef.current)
    }

    // 5. Trigger Staggered Contact cards scroll animation
    if (contactCardRefs.current.length > 0) {
      gsap.fromTo(
        contactCardRefs.current,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactCardRefs.current[0],
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }
    // 6. Check for scroll to contact flag
    if (sessionStorage.getItem('scrollToContact') === 'true') {
      sessionStorage.removeItem('scrollToContact')
      setTimeout(() => {
        const element = document.getElementById('contact')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 550)
    }
  }, [])

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC]">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Hero Section */}
      <header className="relative w-full md:min-h-[90vh] flex flex-col md:flex-row md:items-center md:justify-start bg-[#0D0E16] overflow-hidden py-12 md:py-20 px-6 sm:px-12 md:px-24">
        {/* Desktop Background Image */}
        <div
          className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: "url('/images/hero/hero-bg.png')",
          }}
        />

        {/* Dark Overlay (Desktop Only) */}
        <div className="hidden md:block absolute inset-0 bg-black/25 z-0" />

        {/* Mobile Section 1: Hero Image (bg-contain to fit perfectly) */}
        <div
          className="md:hidden w-full h-[35vh] bg-contain bg-center bg-no-repeat mb-8 z-10"
          style={{
            backgroundImage: "url('/images/hero/hero-bg.png')",
          }}
        />

        {/* Hero Left Content / Mobile Section 2: Text */}
        <div className="relative z-10 w-full md:max-w-2xl text-white flex flex-col items-center md:items-start text-center md:text-left select-none">
          {/* HI, I'M block */}
          <div className="relative inline-block mb-3">
            <p
              ref={hiRef}
              className="text-[#4285F4] text-sm sm:text-base font-bold tracking-widest uppercase"
            >
              Hi, I'm
            </p>
            <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
              <path
                ref={hiUnderlineRef}
                d="M 0 5 L 100 5"
                stroke="#4285F4"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* SOHAN.P.RAI with sweep gradient effect */}
          <h1
            ref={nameRef}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-400 to-white bg-[length:200%_auto] bg-[200%_0]"
          >
            SOHAN.P.RAI
          </h1>

          {/* Subheading 1: Computer Science Engineering */}
          <div className="relative inline-block mb-2">
            <h2
              ref={sub1Ref}
              className="text-lg sm:text-2xl font-bold tracking-wide text-gray-200"
            >
              Computer Science Engineering Student
            </h2>
            <svg className="w-full h-1 mt-1" viewBox="0 0 200 10" fill="none">
              <path
                ref={sub1UnderlineRef}
                d="M 0 5 Q 100 9 200 5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Subheading 2: Full-Stack MERN Developer */}
          <div className="relative inline-block mb-6">
            <h3
              ref={sub2Ref}
              className="text-base sm:text-lg font-medium tracking-wide text-[#34A853]"
            >
              Full-Stack MERN Developer
            </h3>
            <svg className="w-full h-1 mt-1" viewBox="0 0 150 10" fill="none">
              <path
                ref={sub2UnderlineRef}
                d="M 0 5 L 150 5"
                stroke="#34A853"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Description */}
          <p
            ref={descRef}
            className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8 max-w-lg mx-auto md:mx-0"
          >
            I build sleek, responsive, and high-performance web applications. Focused on engineering clean structures and intuitive user experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 items-center w-full md:w-auto mb-8">
            <button
              ref={addToHeroButtons}
              onClick={() => navigate('/projects')}
              className="group relative w-full md:w-auto text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-full bg-white text-black border border-transparent hover:border-purple-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(168,85,247,0.55)] transition-all duration-300 cursor-pointer text-center overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/15 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] ease-in-out" />
              <span className="relative z-10">View My Work</span>
            </button>
            <button
              ref={addToHeroButtons}
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="group relative w-full md:w-auto text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-full border border-gray-400 text-gray-300 hover:border-purple-400 hover:text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all duration-300 cursor-pointer text-center overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/15 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] ease-in-out" />
              <span className="relative z-10">Contact Me</span>
            </button>
          </div>

          {/* Social Links with hover rotate micro-interaction */}
          <div className="flex items-center justify-center md:justify-start w-full md:w-auto space-x-6">
            <a
              ref={addToHeroSocials}
              href="https://github.com/SohanPRai"
              target="_blank"
              rel="noopener noreferrer"
              className="group/social text-gray-300 hover:text-white hover:scale-115 transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <FiGithub size={20} className="group-hover/social:rotate-6 transition-transform duration-200" />
            </a>
            <a
              ref={addToHeroSocials}
              href="https://www.linkedin.com/in/sohan-p-rai-290a77327"
              target="_blank"
              rel="noopener noreferrer"
              className="group/social text-gray-300 hover:text-white hover:scale-115 transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={20} className="group-hover/social:rotate-6 transition-transform duration-200" />
            </a>
            <a
              ref={addToHeroSocials}
              href="mailto:sohanprai12@gmail.com"
              className="group/social text-gray-300 hover:text-white hover:scale-115 transition-all duration-200"
              aria-label="Send Email"
            >
              <FiMail size={20} className="group-hover/social:rotate-6 transition-transform duration-200" />
            </a>
          </div>

          {/* Scroll Down Indicator */}
          <ScrollIndicator target="about-me" />
        </div>
      </header>

      {/* White Grid Cards Section */}
      <section id="about-me" className="bg-transparent py-24 px-6 sm:px-12 md:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* About Me Card */}
            <div
              ref={addToCardRefs}
              onClick={() => navigate('/about')}
              className="group relative bg-white border border-gray-100/60 p-8 rounded-[24px] shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-purple-400/30 hover:-translate-y-[6px] transition-all duration-[250ms] ease-out cursor-pointer select-none overflow-hidden"
            >
              {/* Subtle developer-themed SVG background pattern */}
              <svg className="absolute inset-0 w-full h-full text-purple-600/2 pointer-events-none z-0" fill="currentColor">
                <pattern id="developer-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="1" />
                  <circle cx="25" cy="25" r="1" />
                  <line x1="5" y1="5" x2="25" y2="25" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                  <path d="M 12 35 L 8 37 L 12 39" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M 18 35 L 22 37 L 18 39" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#developer-pattern)" />
              </svg>

              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center justify-between w-full h-full">
                {/* Left Column (60%): Text & Badges */}
                <div className="w-full md:w-[60%] flex flex-col items-center text-center md:items-start md:text-left">
                  {/* ABOUT ME header */}
                  <div className="relative inline-block mb-3">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#4285F4]">
                      ABOUT ME
                    </h3>
                    <svg className="w-16 h-1 mt-0.5" viewBox="0 0 100 10" fill="none">
                      <path
                        ref={addToHeadingRefs}
                        d="M 0 5 L 100 5"
                        stroke="#a855f7"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <h2 className="text-xl font-bold text-black mb-4">Who I Am</h2>

                  <div className="text-xs sm:text-sm text-gray-500 leading-relaxed space-y-3 mb-6">
                    <p>
                      I am Sohan P. Rai, a Computer Science Engineering student passionate about building modern, scalable and user-friendly web applications.
                    </p>
                    <p>
                      I enjoy transforming ideas into real-world software using the MERN stack while constantly learning new technologies and improving my problem-solving skills.
                    </p>
                    <p>
                      My goal is to become a highly skilled Full-Stack Developer who builds products that create real impact.
                    </p>
                  </div>

                  <span className="text-xs font-bold text-[#4285F4] hover:text-[#3367d6] flex items-center gap-1.5 cursor-pointer transition-colors duration-200 mb-6 group-hover:underline">
                    Read More About Me →
                  </span>

                  {/* 3 Badges */}
                  <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
                    <span className="inline-flex items-center text-[10px] sm:text-xs font-bold tracking-wide text-purple-700 bg-purple-50/60 border border-purple-100 rounded-full px-3 py-1 transition-all duration-200 group-hover:bg-purple-100/90 group-hover:text-purple-800 group-hover:border-purple-200">
                      ✓ Full-Stack MERN
                    </span>
                    <span className="inline-flex items-center text-[10px] sm:text-xs font-bold tracking-wide text-blue-700 bg-blue-50/60 border border-blue-100 rounded-full px-3 py-1 transition-all duration-200 group-hover:bg-blue-100/90 group-hover:text-blue-800 group-hover:border-blue-200">
                      ✓ Problem Solver
                    </span>
                    <span className="inline-flex items-center text-[10px] sm:text-xs font-bold tracking-wide text-green-700 bg-green-50/60 border border-green-100 rounded-full px-3 py-1 transition-all duration-200 group-hover:bg-green-100/90 group-hover:text-green-800 group-hover:border-green-200">
                      ✓ Lifelong Learner
                    </span>
                  </div>
                </div>

                {/* Right Column (40%): Confident Standing Hoodie Anime Character */}
                <div className="w-full md:w-[40%] order-first md:order-last flex flex-col items-center justify-center relative mb-6 md:mb-0">
                  <div className="relative w-full max-w-[160px] md:max-w-none flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-[1.02] animate-char-fade-in animate-char-float">
                    {/* Soft shadow */}
                    <div className="absolute bottom-1 w-[80%] h-3 bg-black/10 rounded-full blur-[4px] pointer-events-none z-0" />

                    {/* Character image */}
                    <img
                      src="/images/about/anime-developer.png"
                      alt="Anime Developer"
                      className="max-h-[320px] object-contain select-none pointer-events-none z-10"
                    />
                  </div>
                </div>
              </div>
            </div>


            {/* Education Card */}
            <div
              ref={addToCardRefs}
              onClick={() => navigate('/education')}
              className="group bg-white border border-gray-100/60 p-8 rounded-[24px] shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-purple-400/30 hover:-translate-y-[6px] transition-all duration-[250ms] ease-out cursor-pointer select-none relative overflow-hidden"
            >
              {/* Subtle SVG curved lines background */}
              <svg className="absolute inset-0 w-full h-full text-[#EA4335]/3 pointer-events-none z-0" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M 0 20 Q 30 50 80 10 T 100 60" />
                <path d="M 20 100 Q 60 70 100 90" />
              </svg>

              <div className="relative z-10">
                <div className="relative inline-block mb-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#EA4335]">
                    EDUCATION
                  </h3>
                  <svg className="w-16 h-1 mt-0.5" viewBox="0 0 100 10" fill="none">
                    <path
                      ref={addToHeadingRefs}
                      d="M 0 5 L 100 5"
                      stroke="#a855f7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-black mb-4">
                  My Academic Background
                </h2>

                {/* Sub-Timeline with Illustrations */}
                <div className="space-y-4 mt-6">
                  {[
                    {
                      school: 'Bethany School',
                      desc: 'Primary & Secondary Education',
                      illustration: (
                        <svg
                          viewBox="0 0 100 100"
                          className="w-10 h-10 text-[#4285F4] opacity-90 transition-transform duration-300 group-hover/edu:scale-105"
                        >
                          <path
                            d="M 20 80 L 80 80 M 30 80 L 30 50 L 50 35 L 70 50 L 70 80 M 50 80 L 50 65 M 40 60 L 45 60 M 55 60 L 60 60"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <polygon points="50,15 53,23 47,23" fill="currentColor" />
                          <line x1="50" y1="23" x2="50" y2="35" stroke="currentColor" strokeWidth="3" />
                        </svg>
                      ),
                    },
                    {
                      school: 'Ambika PU College',
                      desc: 'Modern PU Education',
                      illustration: (
                        <svg
                          viewBox="0 0 100 100"
                          className="w-10 h-10 text-[#EA4335] opacity-90 transition-transform duration-300 group-hover/edu:scale-105"
                        >
                          <path
                            d="M 15 80 L 85 80 M 25 80 L 25 40 L 75 40 L 75 80 M 35 50 H 45 V 60 H 35 Z M 55 50 H 65 V 60 H 55 Z M 45 80 V 70 H 55 V 80"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      school: 'Sahyadri Engineering College',
                      desc: 'Engineering Campus - CSE',
                      illustration: (
                        <svg
                          viewBox="0 0 100 100"
                          className="w-10 h-10 text-purple-600 opacity-90 transition-transform duration-300 group-hover/edu:scale-105"
                        >
                          <path
                            d="M 10 80 L 90 80 M 20 80 L 20 30 L 50 30 L 50 80 M 50 80 L 50 45 L 80 45 L 80 80 M 30 40 H 40 M 30 55 H 40 M 60 55 H 70 M 60 65 H 70"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ),
                    },
                  ].map((edu) => (
                    <div
                      key={edu.school}
                      className="group/edu flex items-center gap-4 p-2.5 rounded-2xl border border-gray-50 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex-shrink-0">{edu.illustration}</div>
                      <div className="flex-grow">
                        <h4 className="text-xs font-bold text-black group-hover/edu:text-purple-600 transition-colors">
                          {edu.school}
                        </h4>
                        <p className="text-[10px] text-gray-500">{edu.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack Card */}
            <div
              ref={addToCardRefs}
              onClick={() => navigate('/skills')}
              className="group relative bg-white border border-gray-100/60 p-8 rounded-[24px] shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-purple-400/30 hover:-translate-y-[6px] transition-all duration-[250ms] ease-out cursor-pointer select-none overflow-hidden"
            >
              {/* Subtle SVG Grid Dots Background */}
              <svg className="absolute inset-0 w-full h-full text-[#FBBC05]/2 pointer-events-none z-0" fill="currentColor">
                <pattern id="grid-dots-tech" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid-dots-tech)" />
              </svg>

              <div className="relative z-10">
                <div className="relative inline-block mb-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#FBBC05]">
                    TECH STACK
                  </h3>
                  <svg className="w-16 h-1 mt-0.5" viewBox="0 0 100 10" fill="none">
                    <path
                      ref={addToHeadingRefs}
                      d="M 0 5 L 100 5"
                      stroke="#a855f7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-black mb-4">
                  Tools & Technologies
                </h2>

                {/* Grid of skill items */}
                <div
                  ref={techStackContainerRef}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6"
                >
                  {[
                    { name: 'React', icon: <FaReact size={34} className="text-[#61DAFB] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'Next.js', icon: <SiNextdotjs size={34} className="text-black group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'Node.js', icon: <FaNodeJs size={34} className="text-[#339933] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'MongoDB', icon: <SiMongodb size={34} className="text-[#47A248] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'JavaScript', icon: <SiJavascript size={34} className="text-[#F7DF1E] bg-black group-hover/skill:scale-110 transition-transform duration-[250ms] rounded" /> },
                    { name: 'Tailwind CSS', icon: <SiTailwindcss size={34} className="text-[#38B2AC] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'Git', icon: <FaGitAlt size={34} className="text-[#F05032] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                    { name: 'GitHub', icon: <FaGithub size={34} className="text-[#181717] group-hover/skill:scale-110 transition-transform duration-[250ms]" /> },
                  ].map((tech) => (
                    <div
                      key={tech.name}
                      ref={addToTechCardRefs}
                      className="group/skill bg-white border border-gray-100/80 rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] aspect-square flex flex-col items-center justify-center p-4 cursor-pointer transition-all duration-[250ms] hover:-translate-y-[6px] hover:shadow-md hover:border-[#7C3AED]"
                    >
                      <div className="mb-3 flex items-center justify-center">
                        {tech.icon}
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold text-gray-700 tracking-wider text-center select-none">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Projects Card */}
            <div
              ref={addToCardRefs}
              onClick={() => navigate('/projects')}
              className="group bg-white border border-gray-100/60 p-8 rounded-[24px] shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-purple-400/30 hover:-translate-y-[6px] transition-all duration-[250ms] ease-out cursor-pointer select-none relative overflow-hidden"
            >
              {/* Subtle SVG Grid Line Background */}
              <svg className="absolute inset-0 w-full h-full text-[#34A853]/3 pointer-events-none z-0" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="90" cy="20" r="15" />
                <circle cx="10" cy="80" r="25" />
                <path d="M 20 0 L 80 100" strokeDasharray="4 4" />
              </svg>

              <div className="relative z-10">
                <div className="relative inline-block mb-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#34A853]">
                    PROJECTS
                  </h3>
                  <svg className="w-16 h-1 mt-0.5" viewBox="0 0 100 10" fill="none">
                    <path
                      ref={addToHeadingRefs}
                      d="M 0 5 L 100 5"
                      stroke="#a855f7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-black mb-4">
                  Projects Portfolio
                </h2>

                {/* Sub-grid with realistic mini project previews */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {/* Project 1: HealthGuard AI */}
                  <div className="group/thumb relative rounded-2xl overflow-hidden shadow-sm aspect-video border border-gray-100/80 bg-slate-50">
                    <svg
                      className="w-full h-full text-gray-200 transition-transform duration-500 group-hover/thumb:scale-105"
                      viewBox="0 0 100 60"
                    >
                      <rect width="100%" height="60" fill="#f8fafc" />
                      <rect width="100%" height="10" fill="#f1f5f9" />
                      {/* Browser Shimmer Sweep */}
                      <line x1="0" y1="5" x2="100" y2="5" stroke="white" strokeWidth="10" className="animate-shimmer-bar opacity-40 pointer-events-none" />
                      <circle cx="6" cy="5" r="1.5" fill="#ef4444" />
                      <circle cx="12" cy="5" r="1.5" fill="#eab308" />
                      <circle cx="18" cy="5" r="1.5" fill="#22c55e" />
                      {/* Purple Graph Widget */}
                      <rect x="8" y="16" width="38" height="18" rx="3" fill="#a855f7" fillOpacity="0.06" stroke="#a855f7" strokeWidth="1" />
                      <path d="M 12 28 Q 20 20 28 30 T 42 22" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                      {/* Medical Widget */}
                      <rect x="52" y="16" width="40" height="36" rx="3" fill="#f1f5f9" />
                      <path d="M 72 26 V 42 M 64 34 H 80" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2.5 left-3 text-[9px] font-bold text-gray-700 bg-white/95 backdrop-blur-sm px-2.5 py-0.5 rounded-full shadow-sm">
                      HealthGuard AI
                    </span>
                  </div>

                  {/* Project 2: Student Information System */}
                  <div className="group/thumb relative rounded-2xl overflow-hidden shadow-sm aspect-video border border-gray-100/80 bg-slate-50">
                    <svg
                      className="w-full h-full text-gray-200 transition-transform duration-500 group-hover/thumb:scale-105"
                      viewBox="0 0 100 60"
                    >
                      <rect width="100%" height="60" fill="#f8fafc" />
                      <rect width="100%" height="10" fill="#f1f5f9" />
                      <line x1="0" y1="5" x2="100" y2="5" stroke="white" strokeWidth="10" className="animate-shimmer-bar opacity-40 pointer-events-none" />
                      <circle cx="6" cy="5" r="1.5" fill="#ef4444" />
                      <circle cx="12" cy="5" r="1.5" fill="#eab308" />
                      <circle cx="18" cy="5" r="1.5" fill="#22c55e" />
                      {/* Table UI and Search */}
                      <rect x="8" y="16" width="34" height="6" rx="2" fill="#e2e8f0" />
                      <rect x="8" y="26" width="84" height="26" rx="3" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                      <line x1="8" y1="34" x2="92" y2="34" stroke="#e2e8f0" strokeWidth="1" />
                      <line x1="8" y1="43" x2="92" y2="43" stroke="#e2e8f0" strokeWidth="1" />
                      {/* Profile Card Icons */}
                      <circle cx="14" cy="30" r="2" fill="#3b82f6" />
                      <circle cx="14" cy="39" r="2" fill="#10b981" />
                      <circle cx="14" cy="48" r="2" fill="#f59e0b" />
                    </svg>
                    <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2.5 left-3 text-[9px] font-bold text-gray-700 bg-white/95 backdrop-blur-sm px-2.5 py-0.5 rounded-full shadow-sm">
                      Student SIS
                    </span>
                  </div>

                  {/* Project 3: Skill Financing Platform */}
                  <div className="group/thumb relative rounded-2xl overflow-hidden shadow-sm aspect-video border border-gray-100/80 bg-slate-50">
                    <svg
                      className="w-full h-full text-gray-200 transition-transform duration-500 group-hover/thumb:scale-105"
                      viewBox="0 0 100 60"
                    >
                      <rect width="100%" height="60" fill="#f8fafc" />
                      <rect width="100%" height="10" fill="#f1f5f9" />
                      <line x1="0" y1="5" x2="100" y2="5" stroke="white" strokeWidth="10" className="animate-shimmer-bar opacity-40 pointer-events-none" />
                      <circle cx="6" cy="5" r="1.5" fill="#ef4444" />
                      <circle cx="12" cy="5" r="1.5" fill="#eab308" />
                      <circle cx="18" cy="5" r="1.5" fill="#22c55e" />
                      {/* Fintech Dashboard */}
                      <rect x="8" y="16" width="38" height="22" rx="3" fill="#1e1b4b" />
                      <rect x="12" y="20" width="8" height="5" rx="1" fill="#f59e0b" />
                      <rect x="52" y="16" width="40" height="36" rx="3" fill="#e2e8f0" />
                      <rect x="58" y="32" width="6" height="15" rx="1" fill="#3b82f6" />
                      <rect x="68" y="24" width="6" height="23" rx="1" fill="#10b981" />
                      <rect x="78" y="28" width="6" height="19" rx="1" fill="#f59e0b" />
                    </svg>
                    <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2.5 left-3 text-[9px] font-bold text-gray-700 bg-white/95 backdrop-blur-sm px-2.5 py-0.5 rounded-full shadow-sm">
                      Skill Finance
                    </span>
                  </div>

                  {/* Project 4: E-Commerce */}
                  <div className="group/thumb relative rounded-2xl overflow-hidden shadow-sm aspect-video border border-gray-100/80 bg-slate-50">
                    <svg
                      className="w-full h-full text-gray-200 transition-transform duration-500 group-hover/thumb:scale-105"
                      viewBox="0 0 100 60"
                    >
                      <rect width="100%" height="60" fill="#f8fafc" />
                      <rect width="100%" height="10" fill="#f1f5f9" />
                      <line x1="0" y1="5" x2="100" y2="5" stroke="white" strokeWidth="10" className="animate-shimmer-bar opacity-40 pointer-events-none" />
                      <circle cx="6" cy="5" r="1.5" fill="#ef4444" />
                      <circle cx="12" cy="5" r="1.5" fill="#eab308" />
                      <circle cx="18" cy="5" r="1.5" fill="#22c55e" />
                      {/* Shopping Grid item and Buy UI */}
                      <rect x="8" y="16" width="38" height="36" rx="3" fill="#e2e8f0" />
                      <circle cx="27" cy="30" r="8" fill="#cbd5e1" />
                      <rect x="52" y="16" width="40" height="16" rx="2" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="1" />
                      <rect x="52" y="36" width="40" height="16" rx="2" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="1" />
                    </svg>
                    <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2.5 left-3 text-[9px] font-bold text-gray-700 bg-white/95 backdrop-blur-sm px-2.5 py-0.5 rounded-full shadow-sm">
                      ZenStore
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* End of White Grid Cards */}
          </div>
        </div>
      </section>

      {/* Full-Width CTA Section */}
      <section id="contact" className="w-full px-6 sm:px-[40px] md:px-[80px] pb-24 bg-transparent">
        <div
          ref={addToCardRefs}
          className="w-full bg-white border border-gray-100/60 rounded-[28px] shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-purple-400/30 transition-all duration-[300ms] ease-out min-h-[380px] md:min-h-[420px] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-8 md:gap-12 relative overflow-hidden select-none"
        >
          {/* Subtle SVG background decorations */}
          <svg className="absolute inset-0 w-full h-full text-purple-600/2 pointer-events-none z-0" fill="currentColor">
            <pattern id="grid-dots-cta-full" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid-dots-cta-full)" />
            {/* Curved connection lines */}
            <path d="M -50 200 C 100 350, 400 50, 900 150" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M 200 350 C 500 150, 700 500, 1100 250" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          </svg>

          {/* Left Column (60% Desktop, 55% Tablet) */}
          <div className="w-full md:w-[55%] flex flex-col items-center md:items-start text-center md:text-left relative z-10">
            <div className="relative inline-block mb-3">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-purple-600">
                LET'S WORK TOGETHER
              </h3>
              <svg className="w-12 h-1 mt-0.5" viewBox="0 0 100 10" fill="none">
                <path
                  ref={addToHeadingRefs}
                  d="M 0 5 L 100 5"
                  stroke="#a855f7"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-black mb-4">
              Let's Turn Your Idea Into Reality.
            </h2>
            
            <div className="text-xs sm:text-sm text-gray-500 leading-relaxed space-y-3 mb-8 max-w-lg">
              <p>
                Whether you're a startup, business owner, student, or individual, I'd love to help bring your ideas to life through modern, responsive, and high-performance web applications.
              </p>
              <p>
                I enjoy building clean, scalable, and user-friendly digital experiences. If you have an idea or project in mind, let's make it happen.
              </p>
              <p className="text-[10px] text-gray-400 font-semibold italic pt-1 block">
                I usually respond within 24–48 hours.
              </p>
            </div>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdMg4jrGI6LaV7hKeU93HOQcOHgiKJnOwjvTsD6nn80lDXidg/viewform?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group-hover:bg-purple-600 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 hover:shadow-[0_0_25px_rgba(168,85,247,0.65)] hover:border-transparent transition-all duration-300 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-black text-white text-xs font-bold tracking-widest uppercase shadow-md cursor-pointer"
            >
              Start a Project →
            </a>
          </div>

          {/* Right Column (40% Desktop, 42% Tablet) */}
          <div className="w-full md:w-[42%] flex flex-col items-center md:items-end justify-center gap-6 relative z-10">
            {/* Stack of 4 Contact Cards */}
            <div className="flex flex-col gap-3 w-full max-w-sm">
              {/* Card 1: Email */}
              <a
                ref={addToContactCardRefs}
                href="mailto:sohanprai12@gmail.com"
                className="group/contact-card bg-white border border-gray-100 p-3.5 rounded-2xl flex items-center gap-4 hover:border-purple-300 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-[300ms] shadow-sm select-none cursor-pointer w-full"
              >
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 group-hover/contact-card:bg-purple-600 group-hover/contact-card:text-white transition-all duration-300 transform group-hover/contact-card:scale-110">
                  <FiMail size={16} />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Email</h4>
                  <span className="text-xs font-semibold text-gray-700 group-hover/contact-card:text-black transition-colors break-all">sohanprai12@gmail.com</span>
                </div>
              </a>

              {/* Card 2: LinkedIn */}
              <a
                ref={addToContactCardRefs}
                href="https://www.linkedin.com/in/sohan-p-rai-290a77327"
                target="_blank"
                rel="noopener noreferrer"
                className="group/contact-card bg-white border border-gray-100 p-3.5 rounded-2xl flex items-center gap-4 hover:border-purple-300 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-[300ms] shadow-sm select-none cursor-pointer w-full"
              >
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 group-hover/contact-card:bg-purple-600 group-hover/contact-card:text-white transition-all duration-300 transform group-hover/contact-card:scale-110">
                  <FiLinkedin size={16} />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">LinkedIn</h4>
                  <span className="text-xs font-semibold text-gray-700 group-hover/contact-card:text-black transition-colors break-all">sohan-p-rai-290a77327</span>
                </div>
              </a>

              {/* Card 3: GitHub */}
              <a
                ref={addToContactCardRefs}
                href="https://github.com/SohanPRai"
                target="_blank"
                rel="noopener noreferrer"
                className="group/contact-card bg-white border border-gray-100 p-3.5 rounded-2xl flex items-center gap-4 hover:border-purple-300 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-[300ms] shadow-sm select-none cursor-pointer w-full"
              >
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 group-hover/contact-card:bg-purple-600 group-hover/contact-card:text-white transition-all duration-300 transform group-hover/contact-card:scale-110">
                  <FiGithub size={16} />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">GitHub</h4>
                  <span className="text-xs font-semibold text-gray-700 group-hover/contact-card:text-black transition-colors break-all">SohanPRai</span>
                </div>
              </a>

              {/* Card 4: Resume */}
              <a
                ref={addToContactCardRefs}
                href="/resume/Sohan_P_Rai_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/contact-card bg-white border border-gray-100 p-3.5 rounded-2xl flex items-center gap-4 hover:border-purple-300 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-[300ms] shadow-sm select-none cursor-pointer w-full"
              >
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 group-hover/contact-card:bg-purple-600 group-hover/contact-card:text-white transition-all duration-300 transform group-hover/contact-card:scale-110">
                  <FiFileText size={16} />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Resume</h4>
                  <span className="text-xs font-semibold text-gray-700 group-hover/contact-card:text-black transition-colors break-all">View Resume PDF</span>
                </div>
              </a>
            </div>

            {/* Floating Paper Airplane Illustration */}
            <div className="relative w-[180px] h-[120px] md:w-[200px] md:h-[130px] flex items-center justify-center flex-shrink-0 z-0">
              <svg viewBox="0 0 100 100" className="w-full h-full text-purple-600">
                {/* Curved Connection Path */}
                <path d="M 10 80 Q 30 30 75 35" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                {/* Glowing dots along the path */}
                <circle cx="21" cy="51" r="2.5" fill="#a855f7" className="animate-pulse" />
                <circle cx="42" cy="34" r="2" fill="#a855f7" className="animate-pulse" />
                <circle cx="63" cy="33" r="2.5" fill="#a855f7" className="animate-pulse" />
                
                {/* Paper airplane with slow swaying animation */}
                <g className="animate-sway">
                  <path
                    d="M 75 35 L 50 45 L 63 50 L 68 62 L 75 35 Z"
                    fill="currentColor"
                    fillOpacity="0.1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line x1="63" y1="50" x2="75" y2="35" stroke="currentColor" strokeWidth="2" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Home
