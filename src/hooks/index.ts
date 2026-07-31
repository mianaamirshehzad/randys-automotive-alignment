import { useEffect, useState, useLayoutEffect } from 'react'
import { useMotionValue } from 'framer-motion'
import type Lenis from 'lenis'

export function useIsomorphicLayoutEffect() {
  return typeof window !== 'undefined' ? useLayoutEffect : useEffect
}

export function useMousePosition() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  return { x, y }
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.body.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      setProgress(scrolled / totalHeight)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}

export function useInViewport(ref: React.RefObject<Element>, threshold = 0.1) {
  const [isInViewport, setIsInViewport] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])

  return isInViewport
}

export function useLenis() {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    let rafId = 0
    let instance: Lenis | null = null

    const initLenis = async () => {
      const { default: LenisClass } = await import('lenis')
      instance = new LenisClass({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 * (t -= 1) * Math.sqrt(50 * (1 - t * t) + 1) + 0.5),
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      })

      const raf = (time: number) => {
        instance?.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
      setLenis(instance)
    }
    initLenis()

    return () => {
      cancelAnimationFrame(rafId)
      instance?.destroy()
    }
  }, [])

  return lenis
}

export function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}
