import gsap from 'gsap'

export function playHeroAnimation({
  hiElement,
  nameElement,
  sub1Element,
  sub2Element,
  descElement,
  buttons,
  socials,
  hiUnderline,
  sub1Underline,
  sub2Underline
}) {
  const tl = gsap.timeline()

  // 1. "HI, I'M" slides from left, then its underline grows
  tl.fromTo(
    hiElement,
    { x: -50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
  )
  if (hiUnderline) {
    tl.fromTo(
      hiUnderline,
      { strokeDasharray: 100, strokeDashoffset: 100 },
      { strokeDashoffset: 0, duration: 0.4, ease: 'power1.out' },
      '-=0.2'
    )
  }

  // 2. "SOHAN.P.RAI" slides from left, then has a single purple light sweep
  tl.fromTo(
    nameElement,
    { x: -50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
    '-=0.1'
  )
  // Purple light sweep via backgroundPosition animation
  tl.to(
    nameElement,
    {
      backgroundPosition: '-200% 0',
      duration: 1.2,
      ease: 'power2.inOut',
    },
    '+=0.1'
  )

  // 3. "Computer Science Engineering Student" fades in, then its underline draws
  tl.fromTo(
    sub1Element,
    { opacity: 0 },
    { opacity: 1, duration: 0.5, ease: 'power2.out' },
    '-=0.8'
  )
  if (sub1Underline) {
    tl.fromTo(
      sub1Underline,
      { strokeDasharray: 200, strokeDashoffset: 200 },
      { strokeDashoffset: 0, duration: 0.5, ease: 'power1.out' },
      '-=0.4'
    )
  }

  // 4. "Full-Stack MERN Developer" slides upward, then its green underline draws
  tl.fromTo(
    sub2Element,
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
    '-=0.5'
  )
  if (sub2Underline) {
    tl.fromTo(
      sub2Underline,
      { strokeDasharray: 200, strokeDashoffset: 200 },
      { strokeDashoffset: 0, duration: 0.5, ease: 'power1.out' },
      '-=0.3'
    )
  }

  // 5. Description fades and slides upward slightly
  tl.fromTo(
    descElement,
    { y: 15, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
    '-=0.4'
  )

  // 6. Buttons scale in with a slight bounce
  if (buttons && buttons.length > 0) {
    tl.fromTo(
      buttons,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' },
      '-=0.3'
    )
  }

  // 7. Social icons fade and scale
  if (socials && socials.length > 0) {
    tl.fromTo(
      socials,
      { scale: 0.7, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
      '-=0.2'
    )
  }

  return tl
}
