import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGSAPParallax(ref: React.RefObject<Element>, speed: number = 0.1) {
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const tween = gsap.to(element, {
      y: `${speed * 100}%`,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      tween.kill()
    }
  }, [ref, speed])
}

export function useGSAPReveal(ref: React.RefObject<Element>, options?: { y?: number; x?: number; scale?: number }) {
  const { y = 50, x = 0, scale = 1 } = options || {}
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const tween = gsap.from(element, {
      y,
      x,
      scale,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      tween.kill()
    }
  }, [ref, y, x, scale])
}

export function useGSAPStagger(children: React.RefObject<Element>[], options?: { delay?: number; stagger?: number }) {
  const { delay = 0, stagger = 0.1 } = options || {}
  useEffect(() => {
    if (!children.length) return

    const tweens = children.map((child, i) => {
      if (!child.current) return null
      return gsap.from(child.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: delay + i * stagger,
        scrollTrigger: {
          trigger: child.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => {
      tweens.forEach((tween) => tween?.kill())
    }
  }, [children, delay, stagger])
}

export function useGSAPTextReveal(ref: React.RefObject<Element>) {
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const text = element.textContent || ''
    const chars = text.split('')

    element.innerHTML = chars
      .map((char, i) => `<span style="display:inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
      .join('')

    const spans = element.querySelectorAll('span')
    gsap.from(spans, {
      opacity: 0,
      y: 20,
      stagger: 0.03,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      element.textContent = text
    }
  }, [ref])
}

export function useGSAPNumberAnimate(ref: React.RefObject<HTMLElement>, target: number, options?: { duration?: number; prefix?: string; suffix?: string }) {
  const { duration = 2, prefix = '', suffix = '' } = options || {}
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const obj = { val: 0 }
    const tween = gsap.to(obj, {
      val: target,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = `${prefix}${Math.round(obj.val)}${suffix}`
      },
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      tween.kill()
    }
  }, [ref, target, duration, prefix, suffix])
}

export function useGSAPMagnetic(ref: React.RefObject<Element>, strength: number = 0.3) {
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current as HTMLElement
    let x = 0
    let y = 0
    let rx = 0
    let ry = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      x = (e.clientX - rect.left) / rect.width - 0.5
      y = (e.clientY - rect.top) / rect.height - 0.5
      rx = x * strength * 100
      ry = y * strength * 100
    }

    const animate = () => {
      gsap.to(element, {
        x: rx,
        y: ry,
        ease: 'power2.out',
        duration: 0.3,
      })
      requestAnimationFrame(animate)
    }

    element.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
    }
  }, [ref, strength])
}

export function useGSAPScrollTimeline(sceneRef: React.RefObject<Element>) {
  useEffect(() => {
    if (!sceneRef.current) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: false,
        },
      })

      return () => timeline.kill()
    }, sceneRef.current)

    return () => ctx.revert()
  }, [sceneRef])
}
