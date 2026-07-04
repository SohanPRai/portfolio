import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations(elements) {
  if (elements.length === 0) return

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: elements[0],
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    }
  )
}

export function initHeadingAccents(headings) {
  headings.forEach(({ trigger, path }) => {
    if (!trigger || !path) return
    
    gsap.fromTo(
      path,
      {
        strokeDasharray: 100,
        strokeDashoffset: 100,
      },
      {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: trigger,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    )
  })
}

export function initTechStackAnimation(cards, triggerContainer) {
  if (cards.length === 0 || !triggerContainer) return

  gsap.fromTo(
    cards,
    {
      opacity: 0,
      y: 25,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerContainer,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    }
  )
}
