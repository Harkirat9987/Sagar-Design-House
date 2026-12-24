import { useEffect, useState } from 'react'
import { hasWebGL, prefersReducedMotion } from './three/runtime.js'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Counts up while fonts and the hero 3D scene load, then lifts away.
 * Calls `onReveal` as the curtain starts to lift.
 */
export default function Preloader({ onReveal }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let done = false
    let frame
    let value = 0
    const start = performance.now()

    const assets = Promise.all([
      document.fonts?.ready,
      hasWebGL() ? import('./three/HeroModel.jsx').catch(() => null) : null,
      wait(reduced ? 0 : 1500),
    ])
    Promise.race([assets, wait(5000)]).then(() => {
      done = true
    })

    const tick = () => {
      const goal = done ? 1 : Math.min(0.88, (performance.now() - start) / 1700)
      value += (goal - value) * (reduced ? 1 : 0.075)
      if (done && value > 0.994) {
        setCount(100)
        setLeaving(true)
        onReveal()
        setTimeout(() => setGone(true), reduced ? 0 : 1100)
        return
      }
      setCount(Math.round(value * 100))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onReveal])

  if (gone) return null

  return (
    <div className={leaving ? 'preloader is-leaving' : 'preloader'} aria-hidden="true">
      <div className="preloader-cube">
        {['front', 'back', 'left', 'right', 'top', 'bottom'].map((face) => (
          <span key={face} className={`cube-face cube-${face}`} />
        ))}
      </div>
      <img className="preloader-logo" src={`${import.meta.env.BASE_URL}sagar-design-house.svg`} alt="" />
      <div className="preloader-progress">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
      <span className="preloader-count">{String(count).padStart(3, '0')}</span>
    </div>
  )
}
