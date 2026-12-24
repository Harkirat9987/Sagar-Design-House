import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas.jsx'
import { clamp01, pointer, prefersReducedMotion, sinceReady } from './runtime.js'

const { damp } = THREE.MathUtils

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// Cover-fit photo with scroll zoom/parallax, a liquid ripple that follows
// the cursor, velocity-driven chromatic split and a wavy bottom-up reveal.
const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uPlane;
  uniform vec2 uImage;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uZoom;
  uniform float uShift;
  uniform float uVelocity;
  uniform float uReveal;
  uniform float uTime;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv) {
    float planeRatio = uPlane.x / uPlane.y;
    float imageRatio = uImage.x / uImage.y;
    vec2 scale = planeRatio < imageRatio ? vec2(planeRatio / imageRatio, 1.0) : vec2(1.0, imageRatio / planeRatio);
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    float aspect = uPlane.x / uPlane.y;
    vec2 uv = (vUv - 0.5) / uZoom + 0.5;
    uv.y += uShift;

    vec2 toMouse = (vUv - uMouse) * vec2(aspect, 1.0);
    float dist = length(toMouse);
    float ripple = sin(dist * 26.0 - uTime * 2.6) * exp(-dist * 4.5) * 0.0065 * uHover;
    uv += normalize(toMouse + 1e-5) * ripple;

    vec2 cuv = coverUv(uv);
    float split = uVelocity * 0.006 + uHover * 0.0018 * exp(-dist * 3.5);
    vec3 color = vec3(
      texture2D(uTexture, cuv + vec2(split, 0.0)).r,
      texture2D(uTexture, cuv).g,
      texture2D(uTexture, cuv - vec2(split, 0.0)).b
    );

    float edge = uReveal * 1.15 + sin(vUv.x * 5.0 + uTime * 0.8) * 0.025 * (1.0 - uReveal);
    float alpha = smoothstep(vUv.y - 0.14, vUv.y, edge);
    gl_FragColor = vec4(color, alpha);
  }
`

function Plane({ texture, container }) {
  const material = useRef(null)
  const { size } = useThree()
  const state = useRef({ lastScroll: window.scrollY, velocity: 0 })
  const reduced = prefersReducedMotion()

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uPlane: { value: new THREE.Vector2(1, 1) },
      uImage: { value: new THREE.Vector2(texture.image.width, texture.image.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uZoom: { value: 1.15 },
      uShift: { value: 0 },
      uVelocity: { value: 0 },
      uReveal: { value: reduced ? 1 : 0 },
      uTime: { value: 0 },
    }),
    [texture, reduced],
  )

  useFrame((frame, delta) => {
    const u = material.current?.uniforms
    const element = container.current
    if (!u || !element) return
    const dt = Math.min(delta, 0.05)
    const rect = element.getBoundingClientRect()
    const vh = window.innerHeight

    u.uTime.value = frame.clock.elapsedTime
    u.uPlane.value.set(size.width, size.height)

    // 0 when the section enters from below, 1 when it leaves at the top
    const progress = clamp01((vh - rect.top) / (vh + rect.height))
    u.uZoom.value = damp(u.uZoom.value, 1.16 - progress * 0.16, 6, dt)
    u.uShift.value = (progress - 0.5) * 0.06

    const scrollDelta = window.scrollY - state.current.lastScroll
    state.current.lastScroll = window.scrollY
    state.current.velocity = damp(state.current.velocity, Math.max(-1, Math.min(1, scrollDelta / 60)), 8, dt)
    u.uVelocity.value = state.current.velocity

    const inside =
      pointer.clientX >= rect.left && pointer.clientX <= rect.right && pointer.clientY >= rect.top && pointer.clientY <= rect.bottom
    u.uHover.value = damp(u.uHover.value, inside ? 1 : 0, 4, dt)
    if (inside) {
      const mx = (pointer.clientX - rect.left) / rect.width
      const my = 1 - (pointer.clientY - rect.top) / rect.height
      u.uMouse.value.x = damp(u.uMouse.value.x, mx, 7, dt)
      u.uMouse.value.y = damp(u.uMouse.value.y, my, 7, dt)
    }

    if (!reduced) {
      const revealT = clamp01((sinceReady() - 0.35) / 1.6)
      u.uReveal.value = 1 - Math.pow(1 - revealT, 3)
    }
  })

  return (
    <mesh scale={[size.width, size.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent />
    </mesh>
  )
}

/**
 * Renders `src` as a WebGL photo plane over its container. Calls `onReady`
 * once the texture is uploaded, `onError` if the image or WebGL fails, so the
 * CSS photo underneath can stay as a fallback.
 */
export default function ImagePlane({ src, container, className, onReady, onError }) {
  const [texture, setTexture] = useState(null)

  useEffect(() => {
    let cancelled = false
    let loaded
    new THREE.TextureLoader().load(
      src,
      (result) => {
        if (cancelled) {
          result.dispose()
          return
        }
        result.minFilter = THREE.LinearFilter
        result.generateMipmaps = false
        loaded = result
        setTexture(result)
      },
      undefined,
      () => !cancelled && onError?.(),
    )
    return () => {
      cancelled = true
      loaded?.dispose()
    }
  }, [src, onError])

  if (!texture) return null

  return (
    <SceneCanvas
      className={className}
      orthographic
      camera={{ position: [0, 0, 10], zoom: 1 }}
      onCreated={() => onReady?.()}
      onError={onError}
    >
      <Plane texture={texture} container={container} />
    </SceneCanvas>
  )
}
