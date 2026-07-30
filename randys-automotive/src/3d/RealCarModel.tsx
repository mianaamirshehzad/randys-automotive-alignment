import { useRef, Suspense } from 'react'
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

function CarGLB({ modelUrl, mouseX, mouseY }: { modelUrl: string; mouseX?: any; mouseY?: any }) {
  const carRef = useRef<THREE.Group>(null!)
  const { scene } = useGLTF(modelUrl)

  useFrame((state) => {
    if (carRef.current) {
      carRef.current.rotation.y = state.clock.elapsedTime * 0.05
      if (mouseX && mouseY) {
        const mx = (mouseX.get() || 0) * 0.01
        const my = (mouseY.get() || 0) * 0.01
        carRef.current.rotation.y += mx * 0.05
        carRef.current.rotation.x = my * 0.02
      }
    }
  })

  const cloned = scene.clone()

  cloned.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true
      child.receiveShadow = true
      if (child.material) {
        const mat = child.material as THREE.MeshPhysicalMaterial
        mat.envMapIntensity = 2.5
        mat.needsUpdate = true
      }
    }
  })

  const box = new THREE.Box3().setFromObject(cloned)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  const scale = 3.5 / maxDim

  return <primitive ref={carRef} object={cloned} scale={scale} position={[0, -0.5, 0]} />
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
