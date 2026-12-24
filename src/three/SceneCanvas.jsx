import { Component, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { prefersReducedMotion } from './runtime.js'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    this.props.onError?.(error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * A canvas that only renders while on screen, caps DPR at 2,
 * renders a single still frame for reduced-motion users and
 * fails quietly (the page keeps its non-WebGL design) if WebGL breaks.
 */
export default function SceneCanvas({ className, children, onError, ...canvasProps }) {
  const wrapper = useRef(null)
  const [visible, setVisible] = useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const element = wrapper.current
    if (!element) return undefined
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '120px 0px',
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  let frameloop = visible ? 'always' : 'never'
  if (reduced) frameloop = 'demand'

  return (
    <div ref={wrapper} className={className} aria-hidden="true">
      <SceneErrorBoundary onError={onError}>
        <Canvas
          flat
          frameloop={frameloop}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          {...canvasProps}
        >
          {children}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
