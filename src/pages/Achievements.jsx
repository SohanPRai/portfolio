import React, { useEffect, useRef, useState, useCallback } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollIndicator from '@/components/common/ScrollIndicator'
import { useTransition } from '@/components/transitions/TransitionContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Certificate Images Import
import skillathonImg from '@/assets/images/certificates/hackathons/skillathon2025.png'
import athernexImg from '@/assets/images/certificates/hackathons/athernex.png'
import unixImg from '@/assets/images/certificates/infosys/introduction-to-unix.png'
import linuxBeginnersImg from '@/assets/images/certificates/infosys/linux-for-beginners.png'
import linuxBashImg from '@/assets/images/certificates/infosys/linux-bash-scripting.png'
import linuxFoundationImg from '@/assets/images/certificates/infosys/techa-linux-foundation.png'
import windowsForensicsImg from '@/assets/images/certificates/coursera/windows-os-forensics.png'

gsap.registerPlugin(ScrollTrigger)

const certificatesData = [
  {
    id: 1,
    title: 'Skillathon 2025 Finalist',
    org: 'Bengaluru Skillathon',
    category: 'Hackathon',
    year: '2025',
    img: skillathonImg,
    desc: 'Participated in the Bengaluru Skillathon 2025 Finals after qualifying through multiple evaluation rounds. Worked with a team to design and present an innovative solution for a real-world problem, strengthening my problem-solving, collaboration, and presentation skills.',
    type: 'Competition Finalist Certificate',
    featured: true
  },
  {
    id: 2,
    title: 'Athernex Hackathon',
    org: 'Athernex',
    category: 'Hackathon',
    year: '2024',
    img: athernexImg,
    desc: 'Participated in the Athernex Hackathon organized by leading engineering institutions. Collaborated with teammates to develop a practical solution within a limited timeframe while improving teamwork, creativity, and rapid development skills.',
    type: 'Participation Certificate',
    featured: false
  },
  {
    id: 3,
    title: 'Introduction to Unix',
    org: 'Infosys Springboard',
    category: 'Infosys Springboard',
    year: '2024',
    img: unixImg,
    desc: 'Completed an introductory course covering Unix fundamentals, including command-line navigation, file management, permissions, and shell basics. Built a solid foundation for working in Linux-based development environments.',
    type: 'Course Certificate',
    featured: false
  },
  {
    id: 4,
    title: 'Linux for Beginners',
    org: 'Infosys Springboard',
    category: 'Infosys Springboard',
    year: '2024',
    img: linuxBeginnersImg,
    desc: 'Successfully completed a course covering essential Linux concepts such as terminal usage, filesystem navigation, package management, user administration, and everyday system operations used in software development.',
    type: 'Course Certificate',
    featured: false
  },
  {
    id: 5,
    title: 'Linux Bash Scripting Training',
    org: 'Infosys Springboard',
    category: 'Infosys Springboard',
    year: '2024',
    img: linuxBashImg,
    desc: 'Completed hands-on training in Bash scripting, learning variables, loops, conditions, functions, and automation techniques used to simplify repetitive development and system administration tasks.',
    type: 'Course Certificate',
    featured: false
  },
  {
    id: 6,
    title: 'TechA Linux Programming Foundation',
    org: 'Infosys Springboard',
    category: 'Infosys Springboard',
    year: '2024',
    img: linuxFoundationImg,
    desc: 'Completed foundational Linux programming training covering operating system concepts, command-line tools, scripting, and development workflows. Strengthened practical Linux skills required for backend and cloud environments.',
    type: 'Course Certificate',
    featured: false
  },
  {
    id: 7,
    title: 'Windows OS Forensics',
    org: 'Coursera',
    category: 'Coursera',
    year: '2024',
    img: windowsForensicsImg,
    desc: 'Completed a Coursera course focused on Windows operating system forensics. Learned techniques for analyzing system artifacts, user activity, and digital evidence commonly used in cybersecurity investigations.',
    type: 'Course Certificate',
    featured: false
  }
]

function Achievements() {
  const { isTransitioning } = useTransition()
  const headerRef = useRef(null)
  const featuredCardRef = useRef(null)
  const cardRefs = useRef([])
  cardRefs.current = []

  // Modal Refs
  const modalOverlayRef = useRef(null)
  const modalContentRef = useRef(null)
  const modalImageRef = useRef(null)
  const modalInfoRef = useRef(null)

  const [modalVisible, setModalVisible] = useState(false)
  const [activeCertIdx, setActiveCertIdx] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const addToCardRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el)
    }
  }

  const getBadgeClass = (category) => {
    switch (category) {
      case 'Hackathon':
        return 'bg-purple-50 text-purple-700 border-purple-100'
      case 'Infosys Springboard':
        return 'bg-blue-50 text-blue-700 border-blue-100'
      case 'Coursera':
        return 'bg-amber-50 text-amber-700 border-amber-100'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100'
    }
  }

  // Modal open
  const handleOpenModal = useCallback((index) => {
    if (isAnimating) return
    setActiveCertIdx(index)
    document.body.style.overflow = 'hidden'
    setModalVisible(true)
    setIsAnimating(true)
  }, [isAnimating])

  // Modal close
  const handleCloseModal = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setModalVisible(false)
        setIsAnimating(false)
        document.body.style.overflow = ''
      }
    })

    // Reverse animation
    tl.to(modalContentRef.current, { scale: 0.95, opacity: 0, duration: 0.18, ease: 'power2.in' })
    tl.to(modalOverlayRef.current, { opacity: 0, backdropFilter: 'blur(0px)', duration: 0.15, ease: 'power2.in' }, '-=0.1')
  }, [isAnimating])

  // Previous Certificate
  const handlePrev = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveCertIdx((prev) => (prev === 0 ? certificatesData.length - 1 : prev - 1))
        
        const fadeInTl = gsap.timeline({
          onComplete: () => setIsAnimating(false)
        })
        fadeInTl.fromTo(modalImageRef.current, { opacity: 0, x: -15 }, { opacity: 1, x: 0, duration: 0.18, ease: 'power2.out' })
        fadeInTl.fromTo(modalInfoRef.current, { opacity: 0, x: 15 }, { opacity: 1, x: 0, duration: 0.18, ease: 'power2.out' }, '-=0.12')
      }
    })

    tl.to([modalImageRef.current, modalInfoRef.current], { opacity: 0, duration: 0.12, ease: 'power2.in' })
  }, [isAnimating])

  // Next Certificate
  const handleNext = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveCertIdx((prev) => (prev === certificatesData.length - 1 ? 0 : prev + 1))
        
        const fadeInTl = gsap.timeline({
          onComplete: () => setIsAnimating(false)
        })
        fadeInTl.fromTo(modalImageRef.current, { opacity: 0, x: 15 }, { opacity: 1, x: 0, duration: 0.18, ease: 'power2.out' })
        fadeInTl.fromTo(modalInfoRef.current, { opacity: 0, x: -15 }, { opacity: 1, x: 0, duration: 0.18, ease: 'power2.out' }, '-=0.12')
      }
    })

    tl.to([modalImageRef.current, modalInfoRef.current], { opacity: 0, duration: 0.12, ease: 'power2.in' })
  }, [isAnimating])

  useEffect(() => {
    if (!isTransitioning) {
      const tl = gsap.timeline()

      // Header reveal
      tl.fromTo(headerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }
      )

      // Featured card reveal
      tl.fromTo(featuredCardRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )

      // Grid stagger reveal
      if (cardRefs.current.length > 0) {
        gsap.fromTo(cardRefs.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardRefs.current[0],
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        )
      }

      return () => {
        ScrollTrigger.getAll().forEach(t => t.kill())
      }
    }
  }, [isTransitioning])

  // GSAP Modal Entry
  useEffect(() => {
    if (modalVisible) {
      const tl = gsap.timeline({
        onComplete: () => setIsAnimating(false)
      })

      gsap.set(modalOverlayRef.current, { opacity: 0, backdropFilter: 'blur(0px)' })
      gsap.set(modalContentRef.current, { scale: 0.95, opacity: 0 })
      gsap.set(modalImageRef.current, { x: -20, opacity: 0 })
      gsap.set(modalInfoRef.current, { x: 20, opacity: 0 })

      tl.to(modalOverlayRef.current, {
        opacity: 1,
        backdropFilter: 'blur(10px)',
        duration: 0.2,
        ease: 'power2.out'
      })

      tl.to(modalContentRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.25,
        ease: 'power2.out'
      }, '-=0.1')

      tl.to(modalImageRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.22,
        ease: 'power2.out'
      }, '-=0.1')

      tl.to(modalInfoRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.22,
        ease: 'power2.out'
      }, '-=0.22')
    }
  }, [modalVisible])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalVisible) return
      if (e.key === 'Escape') {
        handleCloseModal()
      } else if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalVisible, isAnimating, activeCertIdx, handleNext, handlePrev, handleCloseModal])

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <header className="relative w-full py-12 md:py-16 bg-[#0D0E16] text-white px-6 sm:px-12 md:px-24 select-none">
        <div ref={headerRef} className="max-w-6xl mx-auto opacity-0">
          <div className="relative inline-block mb-3">
            <p className="text-purple-500 text-xs sm:text-sm font-bold tracking-widest uppercase">
              MY JOURNEY
            </p>
            <svg className="w-12 h-1 mt-1" viewBox="0 0 100 10" fill="none">
              <path
                d="M 0 5 L 100 5"
                stroke="#a855f7"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
            ACHIEVEMENTS
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
            A collection of certifications, hackathons, and milestones that showcase my continuous learning and passion for technology.
          </p>
        </div>
        <ScrollIndicator target="achievements-content" />
      </header>

      {/* Main Content Area */}
      <main id="achievements-content" className="max-w-6xl w-full mx-auto px-6 py-16 flex-grow">
        
        {/* SECTION 1: FEATURED ACHIEVEMENT */}
        <section className="mb-16">
          <div className="relative inline-block mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7]">
              FEATURED ACHIEVEMENT
            </h3>
          </div>

          <div
            ref={featuredCardRef}
            className="group bg-white border border-gray-100/60 rounded-[28px] shadow-sm hover:shadow-[0_20px_40px_rgba(168,85,247,0.08)] hover:border-purple-300 transition-all duration-[300ms] flex flex-col md:flex-row overflow-hidden opacity-0"
          >
            {/* Thumbnail */}
            <div className="w-full md:w-[45%] aspect-video md:aspect-auto bg-slate-50 flex items-center justify-center p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100">
              <img
                src={skillathonImg}
                alt="Bengaluru Skillathon 2025 Finalist"
                loading="lazy"
                className="max-h-[220px] md:max-h-[280px] w-auto object-contain rounded-xl shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            {/* Content Details */}
            <div className="w-full md:w-[55%] p-6 sm:p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100 rounded-full px-3 py-1 block w-fit mb-4">
                  🏆 Hackathon Finalist
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight mb-4">
                  Bengaluru Skillathon 2025 Finalist
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                  Participated in the Bengaluru Skillathon 2025 Finals after qualifying through multiple evaluation rounds. Worked with a team to design and present an innovative solution for a real-world problem, strengthening my problem-solving, collaboration, and presentation skills.
                </p>
              </div>

              <button
                onClick={() => handleOpenModal(0)}
                className="w-fit px-6 py-3.5 bg-black hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer"
              >
                View Certificate
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: CERTIFICATE GALLERY */}
        <section>
          <div className="relative inline-block mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a855f7]">
              CERTIFICATE GALLERY
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificatesData.map((cert, idx) => (
              <div
                key={cert.id}
                ref={addToCardRefs}
                onClick={() => handleOpenModal(idx)}
                className="group bg-white border border-gray-100/60 rounded-[24px] shadow-sm hover:shadow-[0_15px_30px_rgba(168,85,247,0.1)] hover:border-purple-300 hover:-translate-y-2 transition-all duration-[300ms] flex flex-col overflow-hidden opacity-0 cursor-pointer"
              >
                {/* Preview Image */}
                <div className="w-full aspect-[4/3] bg-slate-50 flex items-center justify-center p-6 border-b border-gray-100 relative overflow-hidden">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    loading="lazy"
                    className="max-h-[160px] w-auto object-contain rounded-lg shadow-sm transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Info */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    {/* Category Badge */}
                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border block w-fit mb-3.5 ${getBadgeClass(cert.category)}`}>
                      {cert.category}
                    </span>

                    <h3 className="text-base font-bold text-black mb-2 group-hover:text-purple-600 transition-colors line-clamp-1">
                      {cert.title}
                    </h3>

                    <p className="text-xs font-semibold text-gray-400 mb-4">
                      {cert.org}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100/50">
                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 rounded-lg px-2.5 py-1">
                      📅 {cert.year}
                    </span>
                    <span className="text-[10px] font-bold text-purple-600 group-hover:translate-x-1 transition-transform">
                      View Certificate →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Premium Certificate Modal */}
      {modalVisible && (
        <div
          ref={modalOverlayRef}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md px-4 select-none pointer-events-auto opacity-0"
          onClick={handleCloseModal}
        >
          {/* Modal Card Content */}
          <div
            ref={modalContentRef}
            className="bg-white w-[95vw] max-w-[900px] lg:w-[80vw] h-auto max-h-[90vh] md:max-h-[85vh] rounded-[28px] shadow-2xl overflow-hidden flex flex-col md:flex-row relative opacity-0 scale-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Side: Image */}
            <div
              ref={modalImageRef}
              className="w-full md:w-1/2 bg-slate-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100 relative min-h-[220px] md:min-h-auto"
            >
              <img
                src={certificatesData[activeCertIdx].img}
                alt={certificatesData[activeCertIdx].title}
                loading="lazy"
                className="max-h-[260px] md:max-h-[400px] w-auto object-contain rounded-xl shadow-md"
              />
            </div>

            {/* Right Side: Details & Info */}
            <div
              ref={modalInfoRef}
              className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${getBadgeClass(certificatesData[activeCertIdx].category)}`}>
                    {certificatesData[activeCertIdx].category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-black text-black tracking-tight mb-3">
                  {certificatesData[activeCertIdx].title}
                </h2>

                {/* Info Chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    📅 {certificatesData[activeCertIdx].year}
                  </span>
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    🏢 {certificatesData[activeCertIdx].org}
                  </span>
                  <span className="text-[10px] font-bold text-gray-700 bg-slate-50 border border-gray-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    📄 {certificatesData[activeCertIdx].type}
                  </span>
                </div>

                {/* Explanation */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                  {certificatesData[activeCertIdx].desc}
                </p>
              </div>

              {/* Navigation and Close Buttons */}
              <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-slate-50 border border-gray-100 hover:border-purple-300 hover:bg-white text-gray-700 rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-slate-50 border border-gray-100 hover:border-purple-300 hover:bg-white text-gray-700 rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    Next →
                  </button>
                </div>

                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-purple-600 hover:shadow-md rounded-xl transition-all duration-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Achievements
