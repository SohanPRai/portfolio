import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransitionContext, useTransition } from './TransitionContext'
import { playTransitionTimeline, playRevealTimeline } from './TransitionTimeline'
import TransitionOverlay from './TransitionOverlay'

export function TransitionProvider({ children }) {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const navigate = useNavigate()
  
  const overlayRef = useRef(null)
  const leftBracketRef = useRef(null)
  const rightBracketRef = useRef(null)
  const slashRef = useRef(null)
  const logoContainerRef = useRef(null)

  const navigateWithTransition = (to) => {
    if (isTransitioning) return
    if (window.location.pathname === to) return

    setIsTransitioning(true)

    playTransitionTimeline({
      overlay: overlayRef.current,
      logoContainer: logoContainerRef.current,
      leftBracket: leftBracketRef.current,
      rightBracket: rightBracketRef.current,
      slash: slashRef.current,
      onNavigate: () => {
        navigate(to)
        window.scrollTo(0, 0)
      },
      onComplete: () => {
        playRevealTimeline({
          overlay: overlayRef.current,
          onComplete: () => {
            setIsTransitioning(false)
          }
        })
      }
    })
  }

  return (
    <TransitionContext.Provider
      value={{
        navigateWithTransition,
        isTransitioning,
        overlayRef,
        leftBracketRef,
        rightBracketRef,
        slashRef,
        logoContainerRef
      }}
    >
      {children}
    </TransitionContext.Provider>
  )
}

export function Link({ to, children, className, onClick, ...props }) {
  const { navigateWithTransition } = useTransition()

  const handleClick = (e) => {
    if (onClick) onClick(e)

    const isInternal = to && to.startsWith('/') && !to.startsWith('//')
    
    if (
      isInternal &&
      !e.defaultPrevented &&
      e.button === 0 &&
      (!e.metaKey && !e.altKey && !e.ctrlKey && !e.shiftKey)
    ) {
      e.preventDefault()
      navigateWithTransition(to)
    }
  }

  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}

function PageTransition({ children }) {
  return (
    <TransitionProvider>
      {children}
      <TransitionOverlay />
    </TransitionProvider>
  )
}

export default PageTransition
