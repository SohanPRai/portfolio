import gsap from 'gsap'

export function playIntroAnimation({ container, leftBracket, rightBracket, slash, textAndDots }, onComplete) {
  const tl = gsap.timeline({
    onComplete: onComplete
  })

  // Step 2: Hold for 0.5 seconds
  tl.to({}, { duration: 0.5 })

  // Step 3: Brackets slide smoothly to the sides & Text/Dots fade out
  tl.to(leftBracket, {
    x: '-100vw',
    duration: 1.2,
    ease: 'power3.inOut'
  })
  tl.to(rightBracket, {
    x: '100vw',
    duration: 1.2,
    ease: 'power3.inOut'
  }, '<')
  
  if (textAndDots) {
    tl.to(textAndDots, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '<')
  }

  // Step 4: Slash scales up smoothly
  tl.to(slash, {
    scale: 300,
    duration: 1.5,
    ease: 'power3.inOut',
    transformOrigin: '50% 50%'
  })

  // Step 5: The giant slash becomes a screen wipe, revealing the white screen underneath
  tl.to(container, {
    xPercent: 100,
    duration: 1.0,
    ease: 'power3.inOut'
  })

  return tl
}
