import React from 'react'
import { useTransition } from './TransitionContext'

function TransitionOverlay() {
  const {
    overlayRef,
    leftBracketRef,
    rightBracketRef,
    slashRef,
    logoContainerRef
  } = useTransition()

  return (
    <div
      ref={overlayRef}
      style={{ display: 'none' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto bg-transparent"
    >
      <div ref={logoContainerRef} className="flex flex-col items-center">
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
      </div>
    </div>
  )
}

export default TransitionOverlay
