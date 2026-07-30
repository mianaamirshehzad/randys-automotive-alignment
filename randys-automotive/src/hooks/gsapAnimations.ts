import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGSAPScrollAnimation(
  ref: React.RefObject<Element>,
  animation: 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight',
  options?: { delay?: number; duration?: number; yOffset?: number; xOffset?: number }
) {
  const { delay = 0, duration = 1, yOffset = 30, xOffset = 30 } = options || {}

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    let fromVars: any = { opacity: 0 }

    switch (animation) {
      case 'fadeUp':
        fromVars.y = yOffset
        break
      case 'fadeIn':
        break
      case 'scaleIn':
        fromVars.scale = 0.8
        break
      case 'slideLeft':
        fromVars.x = xOffset
        break
      case 'slideRight':
        fromVars.x = -xOffset
        break
    }

    const ctx = gsap.context(() => {
      gsap.from(element, {
        ...fromVars,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [ref, animation, delay, duration, yOffset, xOffset])
}

export function useParallaxMouse(ref: React.RefObject<Element>, strength = 20) {
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    let x = 0
    let y = 0
    let rx = 0
    let ry = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      x = (e.clientX - rect.left) / rect.width - 0.5
      y = (e.clientY - rect.top) / rect.height - 0.5
      rx = x * strength
      ry = y * strength
    }

    const animate = () => {
      if (element) {
        gsap.to(element, {
          x: rx,
          y: ry,
          ease: 'power2.out',
          duration: 0.5,
        })
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [ref, strength])
}

export function useStaggerChildren(
  containerRef: React.RefObject<Element>,
  childSelector: string,
  options?: { stagger?: number; yOffset?: number; duration?: number }
) {
  const { stagger = 0.1, yOffset = 20, duration = 0.8 } = options || {}

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(childSelector, {
        y: yOffset,
        opacity: 0,
        stagger,
        duration,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    }, containerRef.current)

    return () => ctx.revert()
  }, [containerRef, childSelector, stagger, yOffset, duration])
}
