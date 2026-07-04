import React, { useEffect, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollIndicator from '@/components/common/ScrollIndicator'
import { useTransition } from '@/components/transitions/TransitionContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import sahyadriCampusImg from '@/assets/images/education/sahyadri-campus.png'

gsap.registerPlugin(ScrollTrigger)

const educationData = [
  {
    year: '2024 – 2028 (Pursuing)',
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Sahyadri College of Engineering & Management',
    details: 'Currently pursuing a Bachelor of Engineering in Computer Science Engineering with a strong academic record and a focus on modern software development.',
    color: '#A855F7',
    stats: { label: 'Current SGPA', value: '9.33' },
    badges: ['Computer Science Engineering'],
    focus: [
      'Data Structures & Algorithms',
      'Full-Stack MERN Development',
      'Database Systems',
      'Software Engineering',
      'Modern Web Technologies'
    ]
  },
  {
    year: '2022 – 2024',
    degree: 'Pre-University Education (PCMC)',
    institution: 'Ambika PU College',
    details: 'Completed the PCMC stream with distinction while building a strong analytical foundation in mathematics, logical thinking, and computer science. This period strengthened my problem-solving skills and inspired my journey into software engineering.',
    color: '#EA4335',
    stats: { label: 'Percentage', value: '90%' },
    badges: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science']
  },
  {
    year: '2012 – 2022',
    degree: 'Primary & Secondary Education',
    institution: 'Bethany School',
    details: 'Completed my schooling with excellent academic performance. Built strong discipline, leadership qualities, logical thinking, and developed an early passion for technology and programming.',
    color: '#4285F4',
    stats: { label: 'SSLC Percentage', value: '96.48%' }
  }
]

const statsData = [
  { label: 'Current SGPA', value: '9.33', icon: '🎓' },
  { label: 'PUC Percentage', value: '90%', icon: '📘' },
  { label: 'SSLC Percentage', value: '96.48%', icon: '🏆' }
]

function Education() {
  const { isTransitioning } = useTransition()
  const heroContainerRef = useRef(null)
  const headerRef = useRef(null)
  const imageWrapperRef = useRef(null)
  const parallaxWrapperRef = useRef(null)
  const heroImageRef = useRef(null)
  const glassCardRef = useRef(null)
  const statsWrapperRef = useRef(null)
  const statsValRefs = useRef([])
  const timelineContainerRef = useRef(null)
  const timelineLineRef = useRef(null)
  
  const cardRefs = useRef([])
  cardRefs.current = []
  const dotRefs = useRef([])
  dotRefs.current = []

  const addToCardRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el)
    }
  }

  const addToDotRefs = (el) => {
    if (el && !dotRefs.current.includes(el)) {
      dotRefs.current.push(el)
    }
  }

  // Mouse Parallax (desktop only)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return
    const { clientX, clientY } = e
    const rect = imageWrapperRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (clientX - rect.left - rect.width / 2) / 25
    const y = (clientY - rect.top - rect.height / 2) / 25
    gsap.to(parallaxWrapperRef.current, {
      x: x,
      y: y,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }

  const handleMouseLeave = () => {
    gsap.to(parallaxWrapperRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }

  // Count up numbers animation using GSAP
  const runCountUp = (element, targetValue) => {
    if (!element) return
    const suffix = targetValue.includes('%') ? '%' : ''
    const cleanVal = targetValue.replace('%', '')
    const isFloat = cleanVal.includes('.')
    const numericTarget = parseFloat(cleanVal)
    const obj = { val: 0 }
    
    gsap.to(obj, {
      val: numericTarget,
      duration: 1.5,
      ease: 'power2.out',
      onUpdate: () => {
        const formatted = isFloat ? obj.val.toFixed(2) : Math.round(obj.val)
        element.innerText = `${formatted}${suffix}`
      }
    })
  }

  useEffect(() => {
    if (!isTransitioning) {
      const tl = gsap.timeline()

      // 1. Text reveal
      tl.fromTo(headerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }
      )

      // 2. Image Reveal (clipping mask left-to-right)
      tl.fromTo(imageWrapperRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.75, ease: 'power2.inOut' },
        '-=0.3'
      )

      // 3. Floating glass card fade in
      tl.fromTo(glassCardRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        '-=0.1'
      )

      // 4. Ken Burns Zoom (infinite loop)
      tl.call(() => {
        gsap.to(heroImageRef.current, {
          scale: 1.12,
          duration: 20,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true
        })
      })

      // 5. Academic stats fade upward and count up
      if (statsWrapperRef.current) {
        tl.fromTo(statsWrapperRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            onStart: () => {
              statsValRefs.current.forEach((el, idx) => {
                runCountUp(el, statsData[idx].value)
              })
            }
          },
          '-=0.2'
        )
      }

      // 6. Timeline line growth ScrollTrigger
      const lineAnim = gsap.fromTo(timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineContainerRef.current,
            start: 'top 35%',
            end: 'bottom 65%',
            scrub: true
          }
        }
      )

      // 7. Alternating Card animations & Glowing dots ScrollTrigger
      cardRefs.current.forEach((card, index) => {
        const isFromRight = index % 2 === 0
        const dot = dotRefs.current[index]

        gsap.fromTo(card,
          { x: isFromRight ? 80 : -80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        )

        gsap.fromTo(dot,
          { scale: 1, filter: 'drop-shadow(0 0 0px rgba(168,85,247,0))' },
          {
            scale: 1.25,
            filter: `drop-shadow(0 0 8px ${educationData[index].color})`,
            duration: 0.35,
            scrollTrigger: {
              trigger: card,
              start: 'top 50%',
              end: 'bottom 50%',
              toggleActions: 'play reverse play reverse'
            }
          }
        )
      })

      return () => {
        ScrollTrigger.getAll().forEach(t => t.kill())
        lineAnim.kill()
      }
    }
  }, [isTransitioning])

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <header
        ref={heroContainerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full lg:h-[60vh] md:h-[55vh] h-auto bg-[#0D0E16] text-white px-6 sm:px-12 md:px-24 select-none overflow-hidden py-12 md:py-16 lg:py-0 flex items-center"
      >
        <div className="max-w-6xl w-full mx-auto flex flex-col lg:flex-row lg:items-start items-center justify-between gap-10">
          
          {/* Left: Text */}
          <div ref={headerRef} className="w-full lg:w-1/2 opacity-0">
            <div className="relative inline-block mb-3">
              <p className="text-[#EA4335] text-xs sm:text-sm font-bold tracking-widest uppercase">
                ACADEMIC ROADMAP
              </p>
              <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
                <path
                  d="M 0 5 L 100 5"
                  stroke="#EA4335"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
              EDUCATION
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase">
              My Academic Journey & Qualifications
            </p>
          </div>

          {/* Right: Sahyadri Campus Image with clipping reveal */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div
              ref={imageWrapperRef}
              className="relative w-full max-w-[530px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-800"
              style={{ clipPath: 'inset(0 100% 0 0)' }}
            >
              {/* Parallax Layer */}
              <div ref={parallaxWrapperRef} className="w-full h-full">
                <img
                  ref={heroImageRef}
                  src={sahyadriCampusImg}
                  alt="Sahyadri Campus"
                  loading="eager"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>

              {/* 40% Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

              {/* Floating Glass location card */}
              <div
                ref={glassCardRef}
                className="absolute bottom-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3 rounded-xl text-white opacity-0 text-left shadow-lg"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide">
                  <span>📍</span>
                  <span>Sahyadri College of Engineering & Management</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-semibold text-gray-200 mt-1 pl-5">
                  <span>Mangaluru, Karnataka</span>
                </div>
              </div>
            </div>
          </div>

        </div>
        <ScrollIndicator target="education-content" />
      </header>

      {/* New Academic Stats Section */}
      <section id="education-content" className="max-w-6xl w-full mx-auto px-6 py-12 md:py-16">
        <div
          ref={statsWrapperRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="group bg-white border border-gray-100/60 p-6 rounded-[24px] shadow-sm hover:shadow-[0_15px_30px_rgba(168,85,247,0.1)] hover:border-purple-400/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-5"
            >
              <div className="text-3xl p-4 bg-slate-50 border border-gray-100 rounded-[20px] flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">
                  {stat.label}
                </span>
                <span
                  ref={el => statsValRefs.current[idx] = el}
                  className="text-2xl font-black text-black tracking-tight"
                >
                  0
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Area: Timeline */}
      <main
        ref={timelineContainerRef}
        className="max-w-4xl w-full mx-auto px-6 pb-20 flex-grow relative"
      >
        <div className="relative pl-8 sm:pl-12">
          {/* Vertical Scroll-Growing Line */}
          <div
            ref={timelineLineRef}
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-1 bg-gradient-to-b from-[#A855F7] via-[#EA4335] to-[#4285F4] rounded-full scale-y-0"
          />

          <div className="space-y-14">
            {educationData.map((edu, index) => (
              <div
                key={index}
                ref={addToCardRefs}
                className="relative flex flex-col sm:flex-row gap-4 sm:gap-8 opacity-0"
              >
                {/* Glowing Node Dot marker */}
                <div
                  ref={addToDotRefs}
                  style={{ backgroundColor: edu.color }}
                  className="absolute left-[-26px] sm:left-[-34px] top-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-[3px] border-[#F8FAFC] shadow-sm z-10"
                />

                {/* Left: Year Badge */}
                <div className="sm:w-32 flex-shrink-0">
                  <span className="inline-block text-xs font-bold tracking-wider text-gray-500 bg-gray-100 rounded-full px-3.5 py-1">
                    {edu.year}
                  </span>
                </div>

                {/* Right: Content Card */}
                <div className="flex-grow bg-white border border-gray-100/60 p-6 sm:p-8 rounded-[24px] shadow-sm hover:shadow-[0_15px_30px_rgba(168,85,247,0.12)] hover:-translate-y-2 hover:border-purple-500/60 transition-all duration-300 relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-lg sm:text-xl font-bold text-black mb-1">
                      {edu.degree}
                    </h3>
                    <h4
                      style={{ color: edu.color }}
                      className="text-xs sm:text-sm font-semibold mb-4"
                    >
                      {edu.institution}
                    </h4>
                    
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {edu.details}
                    </p>

                    {/* Stat Badge */}
                    {edu.stats && (
                      <div className="flex items-center gap-2 bg-slate-50 border border-gray-100 rounded-xl px-3 py-1.5 w-fit mt-3">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{edu.stats.label}:</span>
                        <span className="text-xs font-bold text-black">{edu.stats.value}</span>
                      </div>
                    )}

                    {/* Courses/Specialization badges */}
                    {edu.badges && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {edu.badges.map((badge, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-bold tracking-wider text-purple-700 bg-purple-50 border border-purple-100 rounded-full px-2.5 py-0.5"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Focus Points List */}
                    {edu.focus && (
                      <div className="mt-5 pt-4 border-t border-gray-100/85">
                        <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2.5">Key Focus</h5>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {edu.focus.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  </div>

                  {/* Corner Accent Decor */}
                  <div
                    style={{ backgroundColor: edu.color }}
                    className="absolute top-0 right-0 w-24 h-1 opacity-10"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Education
