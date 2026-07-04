import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { playIntroAnimation } from '@/animations/introAnimation'

function Intro({ onComplete }) {
  const containerRef = useRef(null)
  const leftBracketRef = useRef(null)
  const rightBracketRef = useRef(null)
  const slashRef = useRef(null)
  const textAndDotsRef = useRef(null)
  const dotsContainerRef = useRef(null)

  useEffect(() => {
    // 1. Play the main opening sequence
    if (
      containerRef.current &&
      leftBracketRef.current &&
      rightBracketRef.current &&
      slashRef.current &&
      textAndDotsRef.current
    ) {
      playIntroAnimation({
        container: containerRef.current,
        leftBracket: leftBracketRef.current,
        rightBracket: rightBracketRef.current,
        slash: slashRef.current,
        textAndDots: textAndDotsRef.current,
      }, onComplete)
    }

    // 2. Play the infinite looping dots loading animation
    if (dotsContainerRef.current) {
      const dots = dotsContainerRef.current.children
      const dotsTimeline = gsap.timeline({ repeat: -1 })
      
      Array.from(dots).forEach((dot, index) => {
        dotsTimeline.to(dot, {
          y: -6,
          duration: 0.25,
          yoyo: true,
          repeat: 1,
          ease: 'power1.inOut'
        }, index * 0.12)
      })

      return () => {
        dotsTimeline.kill()
      }
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50 overflow-hidden"
    >
      <div className="flex flex-col items-center select-none">
        {/* Crisp Custom SVG Logo */}
        <svg
          viewBox="0 0 100 100"
          className="w-28 h-28 sm:w-36 sm:h-36 text-black overflow-visible"
        >
          {/* Group 1: Left Bracket < (Google Blue) */}
          <g ref={leftBracketRef}>
            <path
              d="M 33 30 L 15 50 L 33 70"
              fill="none"
              stroke="#4285F4"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Group 2: Slash / (Google Green) */}
          <g ref={slashRef}>
            <line
              x1="45"
              y1="80"
              x2="55"
              y2="20"
              stroke="#34A853"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>

          {/* Group 3: Right Bracket > (Google Red) */}
          <g ref={rightBracketRef}>
            <path
              d="M 67 30 L 85 50 L 67 70"
              fill="none"
              stroke="#EA4335"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* Text and Dots Wrapper */}
        <div
          ref={textAndDotsRef}
          className="flex flex-col items-center mt-10"
        >
          {/* Typography Text */}
          <div className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-gray-400 uppercase">
            INITIALIZING PORTFOLIO...
          </div>

          {/* Staggered Looping Dots */}
          <div
            ref={dotsContainerRef}
            className="flex items-center space-x-3 mt-5"
          >
            {/* Dot 1: Blue */}
            <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
            {/* Dot 2: Red */}
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
            {/* Dot 3: Yellow */}
            <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
            {/* Dot 4: Green */}
            <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Intro
