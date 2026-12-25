import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas.jsx'
import { clamp01, palette, pointer, runtime, sinceReady } from './runtime.js'

const { damp } = THREE.MathUtils
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4)

// An axonometric architectural model: plinth, cantilevered floor plates,
// slender columns, a fin wall and one burgundy volume.
// `level` drives how far a piece lifts in the exploded (scrolled) view.
const SLABS = [
  { pos: [0, -1.55, 0], size: [4.6, 0.14, 3.2], color: palette.paperDeep, level: 0 },
  { pos: [0.25, -0.45, 0.05], size: [3.4, 0.1, 2.3], color: palette.paperLight, level: 1 },
  { pos: [-0.35, 0.65, 0.15], size: [3.1, 0.1, 2.4], color: palette.paperLight, level: 2 },
  { pos: [0.4, 1.75, -0.05], size: [2.2, 0.1, 1.6], color: palette.paperLight, level: 3 },
]

function buildParts() {
  const parts = [...SLABS]

  // Columns under each upper slab, inset from its corners
  for (let i = 1; i < SLABS.length; i += 1) {
    const upper = SLABS[i]
    const lower = SLABS[i - 1]
    const bottom = lower.pos[1] + lower.size[1] / 2
    const top = upper.pos[1] - upper.size[1] / 2
    const height = top - bottom
    const inset = 0.28
    const hx = upper.size[0] / 2 - inset
    const hz = upper.size[2] / 2 - inset
    ;[[-hx, -hz], [hx, -hz], [-hx, hz], [hx, hz]].forEach(([x, z]) => {
      parts.push({
        pos: [upper.pos[0] + x, bottom + height / 2, upper.pos[2] + z],
        size: [0.055, height, 0.055],
        color: '#3a2a27',
        level: i - 0.5,
        thin: true,
      })
    })
  }

  // Fin wall and the burgundy volume give the model its character
  parts.push({ pos: [1.78, -0.42, -0.35], size: [0.08, 2.1, 1.5], color: palette.paperDeep, level: 0.6 })
  parts.push({ pos: [-1.05, -0.44, 0.55], size: [1.0, 2.05, 0.95], color: palette.wine, level: 0.9 })

  // Assemble bottom-up
  return parts
    .sort((a, b) => a.pos[1] - b.pos[1])
    .map((part, index) => ({ ...part, delay: 0.1 + index * 0.075, spin: (index % 2 ? 1 : -1) * (0.5 + ((index * 37) % 10) / 12) }))
}

function Part({ part }) {
  const mesh = useRef(null)

  useFrame(() => {
    const element = mesh.current
    if (!element) return
    const t = clamp01((sinceReady() - part.delay) / 1.15)
    const eased = easeOutQuart(t)
    element.visible = t > 0
    element.position.set(
      part.pos[0],
      part.pos[1] + (1 - eased) * 4.5 + part.level * runtime.explode * 0.62,
      part.pos[2],
    )
    element.rotation.y = (1 - eased) * part.spin
  })

  return (
    <mesh ref={mesh} visible={false}>
      <boxGeometry args={part.size} />
      <meshStandardMaterial color={part.color} roughness={0.9} metalness={0} />
      {!part.thin && <Edges threshold={15} color={palette.ink} transparent opacity={0.5} />}
    </mesh>
  )
}

function useSoftShadowTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const context = canvas.getContext('2d')
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(36,36,33,0.28)')
    gradient.addColorStop(0.55, 'rgba(36,36,33,0.1)')
    gradient.addColorStop(1, 'rgba(36,36,33,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(canvas)
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

function Model() {
  const group = useRef(null)
  const grid = useRef(null)
  const parts = useMemo(buildParts, [])
  const shadow = useSoftShadowTexture()
  const { size, camera, invalidate } = useThree()
  const hero = useMemo(() => document.querySelector('.hero'), [])

  useEffect(() => {
    const material = grid.current?.material
    if (material) {
      material.transparent = true
      material.opacity = 0.45
    }
    // One extra frame for reduced-motion (demand) mode once sizes settle
    invalidate()
  }, [invalidate])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    const heroHeight = hero?.offsetHeight || window.innerHeight
    const explodeTarget = clamp01(window.scrollY / (heroHeight * 0.85))
    runtime.explode = damp(runtime.explode, explodeTarget, 5, dt)

    g.rotation.y = damp(g.rotation.y, -0.35 + Math.sin(t * 0.18) * 0.18 + pointer.x * 0.32 + runtime.explode * 0.7, 2.6, dt)
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.06, 2.6, dt)
    g.position.y = Math.sin(t * 0.7) * 0.04 - runtime.explode * 0.6

    const fit = Math.min(size.width / 6.6, size.height / 6.4)
    camera.zoom = damp(camera.zoom, fit / (1 + runtime.explode * 0.45), 4, dt)
    camera.updateProjectionMatrix()
  })

  return (
    <group ref={group}>
      {parts.map((part, index) => (
        <Part key={index} part={part} />
      ))}
      <mesh position={[0, -1.63, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[7.5, 5.6, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      <gridHelper ref={grid} args={[18, 36, palette.line, palette.line]} position={[0, -1.64, 0]} />
    </group>
  )
}

export default function HeroModel({ className }) {
  return (
    <SceneCanvas className={className} orthographic camera={{ position: [10, 7.5, 10], zoom: 80, near: 0.1, far: 100 }}>
      <fog attach="fog" args={[palette.paper, 15, 27]} />
      <ambientLight intensity={1.45} />
      <directionalLight position={[-5, 9, 4]} intensity={1.55} />
      <directionalLight position={[6, 3, -5]} intensity={0.55} />
      <Model />
    </SceneCanvas>
  )
}
