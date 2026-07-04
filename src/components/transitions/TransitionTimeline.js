import gsap from 'gsap'

export function playTransitionTimeline({ overlay, logoContainer, leftBracket, rightBracket, slash, onNavigate, onComplete }) {
  const tl = gsap.timeline({
    onComplete: onComplete
  })

  // Set initial styles before starting the animation
  gsap.set(overlay, {
    display: 'flex',
    opacity: 0,
    backgroundColor: 'rgba(0, 0, 0, 0)',
    backdropFilter: 'blur(0px)',
    filter: 'brightness(1)'
  })

  gsap.set(logoContainer, {
    opacity: 0
  })

  gsap.set(leftBracket, {
    x: 0
  })

  gsap.set(rightBracket, {
    x: 0
  })

  gsap.set(slash, {
    scale: 1,
    transformOrigin: '50% 50%'
  })

  // STEP 2: Apply backdrop-filter: blur(6px); filter: brightness(0.9); opacity: 0.95; Duration 0.15s
  tl.to(overlay, {
    opacity: 0.95,
    backdropFilter: 'blur(6px)',
    filter: 'brightness(0.9)',
    backgroundColor: 'rgba(13, 14, 22, 0.15)', // dim overlay
    duration: 0.15,
    ease: 'power2.out'
  })

  // STEP 3: Display centered logo, fade in quickly (starts near end of overlay fade)
  tl.to(logoContainer, {
    opacity: 1,
    duration: 0.1,
    ease: 'power1.out'
  }, '-=0.05')

  // STEP 4: Blue < slides left, Red > slides right. Duration 0.25s
  tl.to(leftBracket, {
    x: -45,
    duration: 0.25,
    ease: 'power2.inOut'
  })

  tl.to(rightBracket, {
    x: 45,
    duration: 0.25,
    ease: 'power2.inOut'
  }, '<')

  // Immediately after, Green / scales rapidly until it fills the viewport. Duration 0.30s
  // Simultaneously, we fade the overlay's background color to solid green to avoid any edge gaps.
  tl.to(slash, {
    scale: 250,
    duration: 0.30,
    ease: 'power2.in'
  })

  tl.to(overlay, {
    backgroundColor: '#34A853',
    duration: 0.30,
    ease: 'power2.in'
  }, '<')

  // STEP 5: While the slash expands (at the end of expansion, when green covers screen), trigger navigation
  tl.call(() => {
    if (onNavigate) onNavigate()
  })

  // Add a tiny delay to ensure page renders before starting reveal (prevents flashing)
  tl.to({}, { duration: 0.05 })

  return tl
}

export function playRevealTimeline({ overlay, onComplete }) {
  const tl = gsap.timeline({
    onComplete: onComplete
  })

  // STEP 6: Reveal destination page, remove slash, start entrance animations (Duration 0.15s)
  tl.to(overlay, {
    opacity: 0,
    backdropFilter: 'blur(0px)',
    filter: 'brightness(1)',
    duration: 0.15,
    ease: 'power2.out'
  })

  // Clean up styles
  tl.set(overlay, {
    display: 'none',
    backgroundColor: 'rgba(0, 0, 0, 0)',
    backdropFilter: 'blur(0px)',
    filter: 'brightness(1)'
  })

  return tl
}
