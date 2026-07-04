import React, { useEffect, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollIndicator from '@/components/common/ScrollIndicator'
import { useTransition } from '@/components/transitions/TransitionContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaAws, FaJava, FaCode, FaServer, FaDatabase, FaTools, FaCloud, FaBook } from 'react-icons/fa'
import { SiNextdotjs, SiTailwindcss, SiJavascript, SiMongodb, SiExpress, SiFirebase, SiSupabase, SiVercel, SiNetlify, SiPostman, SiC, SiCplusplus } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: <FaCode size={18} className="text-[#4285F4]" />,
    color: '#4285F4',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" />, tooltip: 'HyperText Markup Language', glow: 'hover:border-[#E34F26]/50 hover:shadow-[0_12px_24px_rgba(227,79,38,0.12)]' },
      { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" />, tooltip: 'Cascading Style Sheets', glow: 'hover:border-[#1572B6]/50 hover:shadow-[0_12px_24px_rgba(21,114,182,0.12)]' },
      { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E] bg-black rounded-sm" />, tooltip: 'Dynamic Web Scripting Language', glow: 'hover:border-[#F7DF1E]/50 hover:shadow-[0_12px_24px_rgba(247,223,30,0.12)]' },
      { name: 'React.js', icon: <FaReact className="text-[#61DAFB]" />, tooltip: 'Modern JavaScript Library', glow: 'hover:border-[#61DAFB]/50 hover:shadow-[0_12px_24px_rgba(97,218,251,0.12)]' },
      { name: 'Next.js', icon: <SiNextdotjs className="text-black" />, tooltip: 'Production React Framework', glow: 'hover:border-black/50 hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)]' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#38B2AC]" />, tooltip: 'Utility-First CSS Framework', glow: 'hover:border-[#38B2AC]/50 hover:shadow-[0_12px_24px_rgba(56,178,172,0.12)]' }
    ]
  },
  {
    title: 'Backend Development',
    icon: <FaServer size={18} className="text-[#34A853]" />,
    color: '#34A853',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" />, tooltip: 'JavaScript Runtime Environment', glow: 'hover:border-[#339933]/50 hover:shadow-[0_12px_24px_rgba(51,153,51,0.12)]' },
      { name: 'Express.js', icon: <SiExpress className="text-[#555555]" />, tooltip: 'Web Application Framework', glow: 'hover:border-[#555555]/50 hover:shadow-[0_12px_24px_rgba(85,85,85,0.12)]' },
      { name: 'REST APIs', icon: <FaServer className="text-gray-600" />, tooltip: 'Representational Style Services', glow: 'hover:border-gray-500/50 hover:shadow-[0_12px_24px_rgba(100,100,100,0.12)]' }
    ]
  },
  {
    title: 'Programming Languages',
    icon: <FaCode size={18} className="text-[#FBBC05]" />,
    color: '#FBBC05',
    skills: [
      { name: 'C', icon: <SiC className="text-[#A8B9CC]" />, tooltip: 'Procedural Systems Language', glow: 'hover:border-[#A8B9CC]/50 hover:shadow-[0_12px_24px_rgba(168,185,204,0.12)]' },
      { name: 'C++', icon: <SiCplusplus className="text-[#00599C]" />, tooltip: 'Object-Oriented System Language', glow: 'hover:border-[#00599C]/50 hover:shadow-[0_12px_24px_rgba(0,89,156,0.12)]' },
      { name: 'Java', icon: <FaJava className="text-[#007396]" />, tooltip: 'Class-Based Object-Oriented Language', glow: 'hover:border-[#007396]/50 hover:shadow-[0_12px_24px_rgba(0,115,150,0.12)]' },
      { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E] bg-black rounded-sm" />, tooltip: 'Dynamic Web Scripting Language', glow: 'hover:border-[#F7DF1E]/50 hover:shadow-[0_12px_24px_rgba(247,223,30,0.12)]' }
    ]
  },
  {
    title: 'Databases',
    icon: <FaDatabase size={18} className="text-[#EA4335]" />,
    color: '#EA4335',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" />, tooltip: 'NoSQL Document Database', glow: 'hover:border-[#47A248]/50 hover:shadow-[0_12px_24px_rgba(71,162,72,0.12)]' },
      { name: 'Firebase', icon: <SiFirebase className="text-[#FFCA28]" />, tooltip: 'Firebase BaaS by Google', glow: 'hover:border-[#FFCA28]/50 hover:shadow-[0_12px_24px_rgba(255,202,40,0.12)]' },
      { name: 'Supabase', icon: <SiSupabase className="text-[#3ECF8E]" />, tooltip: 'Open Source Postgres BaaS', glow: 'hover:border-[#3ECF8E]/50 hover:shadow-[0_12px_24px_rgba(62,207,142,0.12)]' }
    ]
  },
  {
    title: 'Tools & Deployment',
    icon: <FaTools size={18} className="text-[#9C27B0]" />,
    color: '#9C27B0',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" />, tooltip: 'Distributed Version Control System', glow: 'hover:border-[#F05032]/50 hover:shadow-[0_12px_24px_rgba(240,80,50,0.12)]' },
      { name: 'GitHub', icon: <FaGithub className="text-black" />, tooltip: 'Code Collaboration & Hosting', glow: 'hover:border-black/50 hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)]' },
      { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" />, tooltip: 'API Testing Environment', glow: 'hover:border-[#FF6C37]/50 hover:shadow-[0_12px_24px_rgba(255,108,55,0.12)]' },
      { name: 'VS Code', icon: <VscVscode className="text-[#007ACC]" />, tooltip: 'Source Code IDE Editor', glow: 'hover:border-[#007ACC]/50 hover:shadow-[0_12px_24px_rgba(0,122,204,0.12)]' },
      { name: 'Vercel', icon: <SiVercel className="text-black" />, tooltip: 'Cloud Serverless Front Hosting', glow: 'hover:border-black/50 hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)]' },
      { name: 'Netlify', icon: <SiNetlify className="text-[#00C8C8]" />, tooltip: 'Automated Frontend Web Host', glow: 'hover:border-[#00C8C8]/50 hover:shadow-[0_12px_24px_rgba(0,200,200,0.12)]' }
    ]
  },
  {
    title: 'Cloud',
    icon: <FaCloud size={18} className="text-[#FF9900]" />,
    color: '#FF9900',
    skills: [
      { name: 'AWS', icon: <FaAws className="text-[#FF9900]" />, tooltip: 'Currently Learning Cloud Technologies', glow: 'hover:border-[#FF9900]/50 hover:shadow-[0_12px_24px_rgba(255,153,0,0.12)]' }
    ]
  }
]

const csFundamentals = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'Software Engineering'
]

function Skills() {
  const { isTransitioning } = useTransition()
  const headerRef = useRef(null)
  const categoryRefs = useRef([])
  categoryRefs.current = []
  const iconRefs = useRef([])
  iconRefs.current = []
  const awsCardRef = useRef(null)

  const addToCategoryRefs = (el) => {
    if (el && !categoryRefs.current.includes(el)) {
      categoryRefs.current.push(el)
    }
  }

  const addToIconRefs = (el) => {
    if (el && !iconRefs.current.includes(el)) {
      iconRefs.current.push(el)
    }
  }

  useEffect(() => {
    if (!isTransitioning) {
      const tl = gsap.timeline()

      // Header fade-in
      tl.fromTo(headerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }
      )

      // Category section cards stagger upward
      tl.fromTo(categoryRefs.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: categoryRefs.current[0],
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        },
        '-=0.2'
      )

      // Very subtle float animation on icons
      iconRefs.current.forEach((icon, idx) => {
        gsap.to(icon, {
          y: -4,
          duration: 2 + (idx % 3) * 0.4,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: (idx % 4) * 0.15
        })
      })

      // Active learning border glow for AWS Card
      if (awsCardRef.current) {
        gsap.fromTo(awsCardRef.current,
          { borderColor: 'rgba(168,85,247,0.2)', boxShadow: '0 0 0px rgba(168,85,247,0)' },
          {
            borderColor: 'rgba(168,85,247,0.7)',
            boxShadow: '0 0 12px rgba(168,85,247,0.25)',
            duration: 1.5,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut'
          }
        )
      }

      return () => {
        ScrollTrigger.getAll().forEach(t => t.kill())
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
            <p className="text-[#FBBC05] text-xs sm:text-sm font-bold tracking-widest uppercase">
              TECHNOLOGY STACK
            </p>
            <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
              <path
                d="M 0 5 L 100 5"
                stroke="#FBBC05"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
            Skills & Tools
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
            Languages, Frameworks, Databases, Cloud, Tools and Core Computer Science concepts I use to build modern software.
          </p>
        </div>
        <ScrollIndicator target="skills-content" />
      </header>

      {/* Main Content Area */}
      <main id="skills-content" className="max-w-6xl w-full mx-auto px-6 py-16 flex-grow">
        
        {/* Render structured Categories */}
        <div className="space-y-12">
          {skillGroups.map((group, groupIdx) => (
            <section
              key={groupIdx}
              ref={addToCategoryRefs}
              className="bg-white border border-gray-100/60 p-6 md:p-8 rounded-[24px] shadow-sm opacity-0 relative overflow-hidden flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-8 pb-4 border-b border-gray-100/50">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-center">
                  {group.icon}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-black">
                  {group.title}
                </h2>
              </div>

              {/* Sub-grid of technology cards */}
              <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
                {group.skills.map((skill, idx) => {
                  const isAws = skill.name === 'AWS'
                  return (
                    <div
                      key={idx}
                      ref={isAws ? awsCardRef : null}
                      className={`group/card relative flex flex-col items-center justify-center p-3 sm:p-5 lg:p-6 bg-slate-50/50 border border-gray-100 rounded-xl sm:rounded-[20px] shadow-sm transition-all duration-300 hover:lg:-translate-y-2 hover:lg:scale-[1.03] ${skill.glow}`}
                    >
                      {/* Elegant CSS-driven tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-semibold rounded-lg opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md z-30 after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-slate-900">
                        {skill.tooltip}
                      </div>

                      {/* Floating logo/icon container */}
                      <div
                        ref={addToIconRefs}
                        className="text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3 lg:mb-4 flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                      >
                        {skill.icon}
                      </div>

                      <span className="text-[10px] sm:text-xs font-bold text-gray-800 tracking-wide text-center">
                        {skill.name}
                      </span>

                      {/* AWS Specialized details */}
                      {isAws && (
                        <>
                          <p className="text-[8px] sm:text-[10px] text-gray-500 font-semibold mt-1.5 sm:mt-2.5 text-center">
                            Learning Cloud Technologies
                          </p>
                          <span className="inline-flex items-center text-[7px] sm:text-[8px] font-black uppercase tracking-widest text-purple-700 bg-purple-50 border border-purple-100 rounded-full px-2 py-0.5 sm:px-2.5 sm:py-0.5 mt-2 sm:mt-3 animate-pulse">
                            Currently Learning
                          </span>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Corner decor */}
              <div
                style={{ backgroundColor: group.color }}
                className="absolute top-0 right-0 w-24 h-1 opacity-10"
              />
            </section>
          ))}

          {/* 7. COMPUTER SCIENCE FUNDAMENTALS */}
          <section
            ref={addToCategoryRefs}
            className="bg-white border border-gray-100/60 p-6 md:p-8 rounded-[24px] shadow-sm opacity-0 relative overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-gray-100/50">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-center text-purple-600">
                <FaBook size={18} />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-black">
                Computer Science Fundamentals
              </h2>
            </div>

            {/* Badges Layout */}
            <div className="flex flex-wrap gap-4 mt-2">
              {csFundamentals.map((badge, idx) => (
                <div
                  key={idx}
                  className="transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_8px_25px_rgba(168,85,247,0.1)] bg-slate-50/50 border border-gray-100 rounded-full px-5 py-3 text-xs font-bold text-gray-700 tracking-wide select-none cursor-default flex items-center gap-2.5"
                >
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            {/* Corner decor */}
            <div className="absolute top-0 right-0 w-24 h-1 bg-purple-500 opacity-10" />
          </section>
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Skills
