import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'

export function CarModel({ mouseX, mouseY }: { mouseX?: any; mouseY?: any }) {
  const carRef = useRef<THREE.Group>(null!)
  const [headlightIntensity, setHeadlightIntensity] = useState(0)
  const [taillightIntensity, setTaillightIntensity] = useState(0)
  const [engineRunning, setEngineRunning] = useState(false)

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

  return (
    <group ref={carRef}>
      <CarBody />
      <Headlights intensity={headlightIntensity} />
      <TailLights intensity={taillightIntensity} />
      <DRLights />
      <Wheel position={[-1.3, -0.45, 1.5]} rotation={0} />
      <Wheel position={[1.3, -0.45, 1.5]} rotation={0} />
      <Wheel position={[-1.3, -0.45, -1.5]} rotation={Math.PI} />
      <Wheel position={[1.3, -0.45, -1.5]} rotation={Math.PI} />
      <ExhaustFlame position={[0, -0.3, -1.7]} active={engineRunning} />
    </group>
  )
}

function CarBody() {
  const bodyRef = useRef<THREE.Group>(null!)
  const paintMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0a0a0a'),
        metalness: 0.95,
        roughness: 0.03,
        clearcoat: 1,
        clearcoatRoughness: 0,
        reflectivity: 1,
        envMapIntensity: 2.5,
      }),
    []
  )

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#87ceeb'),
        metalness: 0,
        roughness: 0,
        transmission: 0.9,
        opacity: 0.7,
        transparent: true,
        envMapIntensity: 1,
      }),
    []
  )

  const chromeMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#c0c0c0'),
        metalness: 1,
        roughness: 0.05,
        reflectivity: 1,
        envMapIntensity: 2,
      }),
    []
  )

  return (
    <group ref={bodyRef}>
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[0, 0, 0, 3.2, 1.0, 32]} />
        <primitive object={paintMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1.5, 32, 1]} />
        <primitive object={paintMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 32, 1]} />
        <primitive object={paintMaterial} attach="material" />
      </mesh>
      <mesh position={[-0.9, 0.6, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.6]} />
        <primitive object={glassMaterial} attach="material" />
      </mesh>
      <mesh position={[0.9, 0.6, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.6]} />
        <primitive object={glassMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.9, 0.6]} castShadow>
        <boxGeometry args={[1.2, 0.2, 0.05]} />
        <primitive object={chromeMaterial} attach="material" />
      </mesh>
      <Grille position={[0, 0.3, 1.05]} />
      <Spoiler position={[0, 1.3, -1.0]} />
      <SideSkirt position={[-1.6, -0.2, 0]} />
      <SideSkirt position={[1.6, -0.2, 0]} />
    </group>
  )
}

function Grille({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.0, 0.5, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[-0.4 + i * 0.2, 0, 0.03]}>
          <boxGeometry args={[0.15, 0.3, 0.02]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
        </mesh>
      ))}
    </group>
  )
}

function Spoiler({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.2, 0.1, 0.3]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[-0.55, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.3, 0.05]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0.55, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.3, 0.05]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  )
}

function SideSkirt({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.1, 0.2, 2.0]} />
      <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
    </mesh>
  )
}

interface LightProps {
  intensity: number
}

function Headlights({ intensity }: LightProps) {
  return (
    <>
      <pointLight
        position={[-0.85, 0.3, 1.65]}
        color="#ffffff"
        intensity={intensity * 3 + 0.5}
        distance={15}
        decay={2}
        castShadow
      />
      <pointLight
        position={[0.85, 0.3, 1.65]}
        color="#ffffff"
        intensity={intensity * 3 + 0.5}
        distance={15}
        decay={2}
        castShadow
      />
      <mesh position={[-0.85, 0.3, 1.66]}>
        <boxGeometry args={[0.25, 0.1, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={intensity * 0.9 + 0.3} />
      </mesh>
      <mesh position={[0.85, 0.3, 1.66]}>
        <boxGeometry args={[0.25, 0.1, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={intensity * 0.9 + 0.3} />
      </mesh>
    </>
  )
}

function TailLights({ intensity }: LightProps) {
  return (
    <>
      <pointLight
        position={[-0.85, 0.3, -1.65]}
        color="#ff0000"
        intensity={intensity * 2 + 0.3}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[0.85, 0.3, -1.65]}
        color="#ff0000"
        intensity={intensity * 2 + 0.3}
        distance={10}
        decay={2}
      />
      <mesh position={[-0.85, 0.3, -1.66]}>
        <boxGeometry args={[0.15, 0.08, 0.02]} />
        <meshBasicMaterial color="#ff0000" transparent opacity={intensity * 0.9 + 0.5} />
      </mesh>
      <mesh position={[0.85, 0.3, -1.66]}>
        <boxGeometry args={[0.15, 0.08, 0.02]} />
        <meshBasicMaterial color="#ff0000" transparent opacity={intensity * 0.9 + 0.5} />
      </mesh>
    </>
  )
}

function DRLights() {
  return (
    <group>
      <mesh position={[-1.0, 0.4, 1.55]}>
        <boxGeometry args={[0.35, 0.03, 0.02]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.8} />
      </mesh>
      <mesh position={[1.0, 0.4, 1.55]}>
        <boxGeometry args={[0.35, 0.03, 0.02]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.8} />
      </mesh>
    </group>
  )
}

interface WheelProps {
  position: [number, number, number]
  rotation: number
}

function Wheel({ position, rotation }: WheelProps) {
  const wheelRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.y = state.clock.elapsedTime * 2
    }
  })

  const tireMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0a0a0a'),
        metalness: 0.8,
        roughness: 0.3,
        envMapIntensity: 1.5,
      }),
    []
  )

  const rimMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#c0c0c0'),
        metalness: 0.95,
        roughness: 0.05,
        envMapIntensity: 2,
      }),
    []
  )

  return (
    <group ref={wheelRef} position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[0.38, 0.12, 32, 64]} />
        <primitive object={tireMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.12, 64]} />
        <primitive object={rimMaterial} attach="material" />
      </mesh>
      {[0, 1, 2, 3, 4].map((spoke) => {
        const angle = (spoke / 5) * Math.PI * 2
        return (
          <mesh
            key={spoke}
            position={[
              Math.cos(angle) * 0.1,
              Math.sin(angle) * 0.1,
              0,
            ]}
            castShadow
          >
            <boxGeometry args={[0.04, 0.28, 0.02]} />
            <primitive object={rimMaterial} attach="material" />
          </mesh>
        )
      })}
    </group>
  )
}

function ExhaustFlame({ position, active }: { position: [number, number, number]; active: boolean }) {
  return (
    <mesh position={position}>
      <coneGeometry args={[0.08, 0.3, 16]} />
      <meshBasicMaterial color="#ff4500" transparent opacity={active ? 0.7 : 0} />
    </mesh>
  )
}

export function GarageEnvironment() {
  return (
    <>
      <Environment preset="warehouse" />
      <ambientLight intensity={0.3} color="#00d4ff" />
      <directionalLight
        position={[5, 10, 5]}
        intensity={2}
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
        intensity={1.5}
        color="#00d4ff"
        angle={0.4}
        penumbra={0.5}
        castShadow
      />
      <pointLight position={[-4, 6, -6]} intensity={0.8} color="#00d4ff" decay={2} distance={20} />
      <pointLight position={[4, 6, -6]} intensity={0.8} color="#00d4ff" decay={2} distance={20} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <shadowMaterial opacity={0.4} />
      </mesh>
      <GarageFloor />
      <GarageWalls />
      <GarageLights />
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
