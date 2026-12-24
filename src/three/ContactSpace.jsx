import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import SceneCanvas from './SceneCanvas.jsx'
import { palette, pointer, prefersReducedMotion } from './runtime.js'

const { damp } = THREE.MathUtils
const ARCH_COUNT = 15
const SPACING = 1.7
const DEPTH = ARCH_COUNT * SPACING
const NEAR_Z = 3.4
const SPEED = 0.38

function archPoints(width, height, segments = 28) {
  const radius = width / 2
  const spring = height / 2 - radius
  const points = [new THREE.Vector3(-radius, -height / 2, 0), new THREE.Vector3(-radius, spring, 0)]
  for (let i = 1; i < segments; i += 1) {
    const angle = Math.PI - (i / segments) * Math.PI
    points.push(new THREE.Vector3(Math.cos(angle) * radius, spring + Math.sin(angle) * radius, 0))
  }
  points.push(new THREE.Vector3(radius, spring, 0), new THREE.Vector3(radius, -height / 2, 0))
  return points
}

// An endless colonnade of arches drifting towards the viewer: "space" to give an idea.
function Colonnade() {
  const reduced = prefersReducedMotion()
  const scene = useMemo(() => {
    const group = new THREE.Group()
    const archGeometry = new THREE.BufferGeometry().setFromPoints(archPoints(2.6, 3.6))
    const arches = Array.from({ length: ARCH_COUNT }, () => {
      const material = new THREE.LineBasicMaterial({ color: palette.rose, transparent: true, opacity: 0.8 })
      const line = new THREE.Line(archGeometry, material)
      group.add(line)
      return line
    })

    // Floor rails running into the distance
    const railPoints = []
    ;[-1.3, -0.45, 0.45, 1.3].forEach((x) => railPoints.push(new THREE.Vector3(x, -1.8, NEAR_Z), new THREE.Vector3(x, -1.8, NEAR_Z - DEPTH)))
    const railGeometry = new THREE.BufferGeometry().setFromPoints(railPoints)
    const railMaterial = new THREE.LineBasicMaterial({ color: palette.rose, transparent: true, opacity: 0.28 })
    group.add(new THREE.LineSegments(railGeometry, railMaterial))

    // Drifting dust
    const count = 360
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7
      positions[i * 3 + 2] = NEAR_Z - Math.random() * DEPTH
    }
    const dustGeometry = new THREE.BufferGeometry()
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const dustMaterial = new THREE.PointsMaterial({ color: palette.paperLight, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false })
    const dust = new THREE.Points(dustGeometry, dustMaterial)
    group.add(dust)

    const dispose = () => {
      archGeometry.dispose()
      arches.forEach((arch) => arch.material.dispose())
      railGeometry.dispose()
      railMaterial.dispose()
      dustGeometry.dispose()
      dustMaterial.dispose()
    }
    return { group, arches, dust, dispose }
  }, [])

  useEffect(() => scene.dispose, [scene])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = reduced ? 0 : state.clock.elapsedTime
    const travel = t * SPEED

    scene.arches.forEach((arch, i) => {
      const offset = (((i * SPACING - travel) % DEPTH) + DEPTH) % DEPTH
      const z = NEAR_Z - offset
      arch.position.z = z
      // fade in from the fog, fade out just before passing the camera
      const nearFade = THREE.MathUtils.clamp((NEAR_Z - z) / 1.6, 0, 1)
      arch.material.opacity = 0.6 * nearFade
    })
    scene.dust.position.y = Math.sin(t * 0.15) * 0.3
    scene.dust.rotation.z = t * 0.01

    const cam = state.camera
    cam.position.x = damp(cam.position.x, -1.6 + pointer.x * 0.6, 2.2, dt)
    cam.position.y = damp(cam.position.y, 0.1 + pointer.y * 0.35, 2.2, dt)
    cam.lookAt(-0.9, -0.1, -12)
  })

  return <primitive object={scene.group} />
}

export default function ContactSpace({ className }) {
  return (
    <SceneCanvas className={className} camera={{ position: [-1.6, 0.1, 5.2], fov: 50, near: 0.1, far: 60 }}>
      <fog attach="fog" args={[palette.wineDark, 4, 21]} />
      <Colonnade />
    </SceneCanvas>
  )
}
