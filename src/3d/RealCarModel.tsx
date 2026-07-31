import { useMemo, useRef, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const MODELS = [
  '/models/dodge_challenger_rt.glb',
  '/models/bugatti_bolide_2024.glb',
  '/models/tesla_roadster_2020.glb',
  '/models/lancia_037_stradale_1978.glb',
  '/models/free_concept_car_037_cc0.glb',
]

const FRONT_NAME = /grill|grille|headlight|head_|lightemissive|(^|[._-])ft([._-]|$)/i

function prepareCar(scene: THREE.Scene) {
  const object = scene.clone(true)

  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return
    child.castShadow = true
    child.receiveShadow = true
    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material]
    for (const mat of materials) {
      const m = mat as THREE.MeshPhysicalMaterial
      if (typeof m.envMapIntensity === 'number') m.envMapIntensity = 2.2
      m.needsUpdate = true
    }
  })

  object.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(object)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  const scale = 3.5 / maxDim

  const front = new THREE.Vector3()
  let frontCount = 0
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return
    const mat = child.material as THREE.MeshStandardMaterial
    const isEmissive =
      mat?.emissive &&
      mat.emissive.r + mat.emissive.g + mat.emissive.b > 0.05
    if (FRONT_NAME.test(child.name) || isEmissive) {
      front.add(child.getWorldPosition(new THREE.Vector3()))
      frontCount++
    }
  })

  if (frontCount) {
    front.sub(box.getCenter(new THREE.Vector3()))
    front.y = 0
    if (front.lengthSq() < 0.001) front.set(1, 0, 0)
    front.normalize()
  } else {
    front.set(size.x >= size.z ? 1 : 0, 0, size.x >= size.z ? 0 : 1)
  }

  const targetAngle = 0.5
  const frontAngle = Math.atan2(front.x, front.z)
  const baseRotation = targetAngle - frontAngle

  return {
    object,
    scale,
    center: box.getCenter(new THREE.Vector3()),
    bottomY: box.min.y,
    baseRotation,
  }
}

function CarGLB({
  modelUrl,
  mouseX,
  mouseY,
}: {
  modelUrl: string
  mouseX?: any
  mouseY?: any
}) {
  const carRef = useRef<THREE.Group>(null!)
  const { scene } = useGLTF(modelUrl)

  const config = useMemo(() => prepareCar(scene), [scene])

  useFrame((state, delta) => {
    const ref = carRef.current
    if (!ref) return
    const damp = Math.min(1, delta * 5)
    const t = state.clock.elapsedTime
    const mx = (mouseX?.get() ?? 0) / 10
    const my = (mouseY?.get() ?? 0) / 10

    const sway = Math.sin(t * 0.4) * 0.04
    const targetRotation =
      config.baseRotation + mx * 0.45 + sway
    ref.rotation.y += (targetRotation - ref.rotation.y) * damp
    ref.rotation.x += (my * 0.12 - ref.rotation.x) * damp
    ref.position.y = Math.sin(t * 0.85) * 0.05
  })

  return (
    <group ref={carRef}>
      <primitive
        object={config.object}
        scale={config.scale}
        position={[
          -config.center.x * config.scale,
          -config.bottomY * config.scale,
          -config.center.z * config.scale,
        ]}
      />
    </group>
  )
}

function Placeholder() {
  return (
    <mesh>
      <boxGeometry args={[2, 0.8, 4]} />
      <meshPhysicalMaterial
        color="#0a0a0a"
        metalness={0.95}
        roughness={0.05}
        envMapIntensity={2}
      />
    </mesh>
  )
}

export function RealCarModel({
  mouseX,
  mouseY,
  modelIndex = 0,
}: {
  mouseX?: any
  mouseY?: any
  modelIndex?: number
}) {
  const url = MODELS[modelIndex % MODELS.length]

  return (
    <Suspense fallback={<Placeholder />}>
      <CarGLB modelUrl={url} mouseX={mouseX} mouseY={mouseY} />
    </Suspense>
  )
}

export { MODELS }
