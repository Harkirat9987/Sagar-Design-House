// Shared, non-React state read inside render loops (avoids re-renders).

export const palette = {
  paper: '#f8f3ed',
  paperLight: '#fcfaf6',
  paperDeep: '#ede6dc',
  ink: '#1d1716',
  muted: '#6e625c',
  line: '#dcd3c7',
  wine: '#5f0e0a',
  wineDark: '#3c0805',
  rose: '#bcd1e2',
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Normalised pointer (-1..1) plus raw client coordinates, tracked page-wide
export const pointer = { x: 0, y: 0, clientX: -9999, clientY: -9999 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (event) => {
      pointer.clientX = event.clientX
      pointer.clientY = event.clientY
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

// Set when the preloader lifts; scenes start their intro animations from here
export const runtime = { readyAt: null, explode: 0 }

export const markReady = () => {
  runtime.readyAt = performance.now() / 1000
}

/** Seconds since the site became ready (-1 before, large when motion is reduced). */
export const sinceReady = () => {
  if (prefersReducedMotion()) return 999
  if (runtime.readyAt === null) return -1
  return performance.now() / 1000 - runtime.readyAt
}

let webglSupport
export const hasWebGL = () => {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    webglSupport = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}

export const clamp01 = (value) => Math.min(1, Math.max(0, value))
