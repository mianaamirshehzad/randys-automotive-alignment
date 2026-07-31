import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import { RealCarModel } from './RealCarModel'

export function CarModel({ mouseX, mouseY }: { mouseX?: any; mouseY?: any }) {
  return <RealCarModel mouseX={mouseX} mouseY={mouseY} />
}

export function GarageEnvironment() {
  return (
    <>
      <Environment preset="warehouse" />
      <ambientLight intensity={0.25} color="#0a1520" />
      <directionalLight
        position={[4, 7, 4]}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <spotLight
        position={[0, 10, 0]}
        intensity={1.4}
        color="#00d4ff"
        angle={0.45}
        penumbra={0.6}
        castShadow
      />
      <spotLight
        position={[-6, 3, -4]}
        intensity={2.8}
        color="#00d4ff"
        angle={0.55}
        penumbra={0.9}
      />
      <spotLight
        position={[6, 3, -4]}
        intensity={2.8}
        color="#00d4ff"
        angle={0.55}
        penumbra={0.9}
      />
      <pointLight
        position={[0, 0.6, 0]}
        intensity={1.2}
        color="#00d4ff"
        decay={2}
        distance={5}
      />
      <pointLight
        position={[-4, 6, -6]}
        intensity={0.8}
        color="#00d4ff"
        decay={2}
        distance={20}
      />
      <pointLight
        position={[4, 6, -6]}
        intensity={0.8}
        color="#00d4ff"
        decay={2}
        distance={20}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <shadowMaterial opacity={0.4} />
      </mesh>
      <GarageFloor />
      <GarageWalls />
      <GarageLights />
      <ShowroomTurntable />
      <FloatingParticles />
      <SmokeParticles />
    </>
  )
}

function GarageFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial
        color="#0a0a0a"
        metalness={0.9}
        roughness={0.1}
        envMapIntensity={1.5}
      />
    </mesh>
  )
}

function GarageWalls() {
  return (
    <>
      <mesh position={[0, 5, -10]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-10, 5, 0]} receiveShadow rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[10, 5, 0]} receiveShadow rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
      </mesh>
    </>
  )
}

function GarageLights() {
  return (
    <>
      <pointLight position={[-4, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <pointLight position={[4, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <pointLight position={[0, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <mesh position={[-4, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[4, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </>
  )
}

function useRadialGlowTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')!
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.55)')
    gradient.addColorStop(0.4, 'rgba(0, 212, 255, 0.18)')
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(canvas)
  }, [])
}

function ShowroomTurntable() {
  const glowTexture = useRadialGlowTexture()

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.85, 2.15, 96]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[2.15, 2.24, 96]} />
        <meshBasicMaterial
          color="#0099cc"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null!)
  const particleCount = 150

  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = Math.random() * 3 + 0.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15 - 3
    }
    return positions
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        sizeAttenuation={true}
        color="#00d4ff"
        transparent={true}
        opacity={0.3}
        depthWrite={false}
      />
    </points>
  )
}

function SmokeParticles() {
  const particlesRef = useRef<THREE.Points>(null!)
  const particleCount = 100

  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2
      positions[i * 3 + 1] = Math.random() * 0.5 + 0.1
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2 - 1.5
    }
    return positions
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={particlesRef} position={[0, -0.3, -1.5]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation={true}
        color="#ffffff"
        transparent={true}
        opacity={0.15}
        depthWrite={false}
      />
    </points>
  )
}
