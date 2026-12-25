import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

const imageUrl = (id, width) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

/**
 * Curved 3D carousel: the active project sits forward in the centre in full
 * colour with its details; the others curve away in black and white.
 */
export default function ProjectCarousel({ projects }) {
  const count = projects.length
  const [active, setActive] = useState(0)
  const stage = useRef(null)
  const swipe = useRef(null)

  const go = useCallback((step) => setActive((index) => (index + step + count) % count), [count])

  useEffect(() => {
    const element = stage.current
    if (!element) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
    }
    // Sideways trackpad / shift+wheel scrolling moves one project per gesture
    let lock = 0
    const onWheel = (event) => {
      const dx = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0
      if (Math.abs(dx) < 12) return
      event.preventDefault()
      const now = performance.now()
      if (now - lock < 550) return
      lock = now
      go(dx > 0 ? 1 : -1)
    }
    element.addEventListener('keydown', onKey)
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      element.removeEventListener('keydown', onKey)
      element.removeEventListener('wheel', onWheel)
    }
  }, [go])

  const onPointerDown = (event) => {
    swipe.current = event.clientX
  }
  const onPointerUp = (event) => {
    if (swipe.current === null) return
    const distance = event.clientX - swipe.current
    swipe.current = null
    if (Math.abs(distance) > 40) go(distance < 0 ? 1 : -1)
  }

  return (
    <div className="carousel">
      <div
        ref={stage}
        className="carousel-stage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected works"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipe.current = null }}
      >
        {projects.map((project, index) => {
          // Shortest circular distance from the active card: -2 … 2 are on stage
          let offset = index - active
          if (offset > count / 2) offset -= count
          if (offset < -count / 2) offset += count
          const distance = Math.abs(offset)
          const isActive = offset === 0

          return (
            <article
              key={project.number}
              className={isActive ? 'carousel-card is-active' : 'carousel-card'}
              style={{ '--o': offset, '--d': distance, zIndex: 10 - distance }}
              aria-hidden={distance > 2}
              aria-label={`Project ${project.number}`}
            >
              <button
                type="button"
                className="carousel-photo"
                onClick={() => !isActive && setActive(index)}
                tabIndex={isActive || distance > 2 ? -1 : 0}
                aria-label={isActive ? `Project ${project.number}` : `Show project ${project.number}`}
              >
                <img src={imageUrl(project.image, 900)} alt={project.alt} loading="lazy" draggable="false" />
              </button>

            </article>
          )
        })}
      </div>

      <div className="carousel-controls">
        <button type="button" className="carousel-button" onClick={() => go(-1)} aria-label="Previous project">
          <ArrowLeft size={18} strokeWidth={1.5} />
        </button>
        <div className="carousel-details" aria-live="polite">
          <div className="carousel-details-inner" key={active}>
            <h3>{projects[active].name || 'Project Name'}</h3>
            <p>{projects[active].location || 'Location'}</p>
          </div>
        </div>
        <button type="button" className="carousel-button" onClick={() => go(1)} aria-label="Next project">
          <ArrowRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
