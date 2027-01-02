import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { prefersReducedMotion } from './three/runtime.js'

/** Inertial smooth scrolling; native scrolling is kept for reduced motion. */
export function useSmoothScroll(enabled, resetKey) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return undefined
    const offset = window.matchMedia('(max-width: 680px)').matches ? -70 : -85
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset }, wheelMultiplier: 0.95 })
    let frame = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [enabled, resetKey])
}

/**
 * Writes a 0..1 `--p` custom property on every `[data-depth]` element as it
 * travels up the viewport, for CSS-driven perspective transforms.
 */
export function useScrollDepth(resetKey) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-depth]')]
    if (!elements.length) return undefined
    if (prefersReducedMotion()) {
      elements.forEach((element) => element.style.setProperty('--p', '1'))
      return undefined
    }
    let frame = null
    const update = () => {
      frame = null
      const vh = window.innerHeight
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.85)))
        element.style.setProperty('--p', progress.toFixed(4))
      })
    }
    const request = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [resetKey])
}

/** Spring-smoothed 3D tilt with a moving highlight, for pointer devices. */
export function useTilt(maxDegrees = 7) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion() || window.matchMedia('(hover: none)').matches) return undefined

    const target = { rx: 0, ry: 0, glare: 0 }
    const current = { rx: 0, ry: 0, glare: 0 }
    let frame = null

    const step = () => {
      let moving = false
      Object.keys(target).forEach((key) => {
        current[key] += (target[key] - current[key]) * 0.12
        if (Math.abs(target[key] - current[key]) > 0.001) moving = true
      })
      element.style.setProperty('--rx', `${current.rx.toFixed(3)}deg`)
      element.style.setProperty('--ry', `${current.ry.toFixed(3)}deg`)
      element.style.setProperty('--tx', `${(-current.ry * 1.6).toFixed(2)}px`)
      element.style.setProperty('--ty', `${(current.rx * 1.6).toFixed(2)}px`)
      element.style.setProperty('--glare', current.glare.toFixed(3))
      frame = moving ? requestAnimationFrame(step) : null
    }
    const kick = () => {
      if (frame === null) frame = requestAnimationFrame(step)
    }

    const move = (event) => {
      const rect = element.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      target.ry = (px - 0.5) * maxDegrees * 2
      target.rx = -(py - 0.5) * maxDegrees * 2
      target.glare = 1
      element.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      element.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      kick()
    }
    const leave = () => {
      target.rx = 0
      target.ry = 0
      target.glare = 0
      kick()
    }

    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', leave)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [maxDegrees])

  return ref
}
