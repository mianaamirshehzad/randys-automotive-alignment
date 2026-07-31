import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { forwardRef } from 'react'
import * as THREE from 'three'

interface ModelProps {
  ref: React.Ref<THREE.Group>
}

export function Service3DModel({ serviceId }: { serviceId: string }) {
  const modelRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  switch (serviceId) {
    case 'engine-diagnostics':
      return <EngineDiagnosticsModel ref={modelRef} />
    case 'wheel-alignment':
      return <AlignmentModel ref={modelRef} />
    case 'brake-repair':
      return <BrakeModel ref={modelRef} />
    case 'oil-change':
      return <OilChangeModel ref={modelRef} />
    case 'suspension':
      return <SuspensionModel ref={modelRef} />
    case 'engine-repair':
      return <TransmissionModel ref={modelRef} />
    case 'vehicle-inspection':
      return <ElectricalModel ref={modelRef} />
    case 'preventive-maintenance':
      return <EngineDiagnosticsModel ref={modelRef} />
    default:
      return <EngineDiagnosticsModel ref={modelRef} />
  }
}

const EngineDiagnosticsModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <EngineBlock />
    <Turbocharger position={[-0.5, 0.3, 0]} />
    <Alternator position={[0.5, 0.3, 0]} />
    <Radiator position={[0, -0.3, 0]} />
    <SparkPlug position={[-0.3, 0.5, 0]} />
    <SparkPlug position={[0.3, 0.5, 0]} />
    <OilFilter position={[0, 0.7, 0]} />
  </group>
))

const AlignmentModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <AlignmentMachine />
    <WheelWithTire position={[-1, 0, 0]} />
    <WheelWithTire position={[1, 0, 0]} />
    <LaserBeam position={[-1, 0, -1]} color="#ff0000" />
    <LaserBeam position={[1, 0, -1]} color="#ff0000" />
    <LaserBeam position={[-1, 0, 1]} color="#00ff00" />
    <LaserBeam position={[1, 0, 1]} color="#00ff00" />
  </group>
))

const BrakeModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <BrakeRotor position={[0, 0, 0]} />
    <BrakePad position={[-0.35, 0, 0]} />
    <BrakePad position={[0.35, 0, 0]} />
    <BrakeCaliper position={[0, 0.3, 0]} />
    <WheelHub position={[0, 0, 0]} />
  </group>
))

const OilChangeModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <OilPan position={[0, 0, 0]} />
    <OilFilter position={[0.4, 0.3, 0]} />
    <OilDrain position={[0, -0.5, 0]} />
    <OilFlow position={[0, -0.3, 0]} />
    <EngineBlockMini position={[0, 0.5, 0]} />
  </group>
))

const SuspensionModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <ShockAbsorber position={[-0.4, 0, 0]} />
    <ShockAbsorber position={[0.4, 0, 0]} />
    <CoilSpring position={[-0.4, 0, 0]} />
    <CoilSpring position={[0.4, 0, 0]} />
    <ControlArm position={[0, -0.4, 0]} />
    <SteeringRack position={[0, -0.2, 0]} />
    <WheelHub position={[0, -0.8, 0]} />
  </group>
))

const TransmissionModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <TransmissionCase />
    <Gear position={[0, 0.4, 0]} size={0.25} teeth={20} />
    <Gear position={[0, 0, 0]} size={0.35} teeth={30} />
    <Gear position={[0, -0.4, 0]} size={0.3} teeth={24} />
    <Clutch position={[0, 0.6, 0]} />
    <Differential position={[0, -0.6, 0]} />
  </group>
))

const ElectricalModel = forwardRef<THREE.Group>((_, ref) => (
  <group ref={ref}>
    <Battery position={[-0.5, 0, 0]} />
    <ECU position={[0.5, 0, 0]} />
    <SparkPlug position={[-0.5, 0.5, 0]} />
    <CurrentFlow position={[-0.5, 0, 0]} target={[0.5, 0, 0]} />
    <Dashboard position={[0, 0.5, 0]} />
  </group>
))

const chromeMat = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#c0c0c0'),
  metalness: 0.95,
  roughness: 0.05,
  envMapIntensity: 2,
})

const steelMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#333333'),
  metalness: 0.8,
  roughness: 0.2,
})

const engineBlockMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#1a1a1a'),
  metalness: 0.9,
  roughness: 0.1,
})

const aluminumMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#c0c0c0'),
  metalness: 0.7,
  roughness: 0.3,
})

const tireMat = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#0a0a0a'),
  metalness: 0.8,
  roughness: 0.3,
  envMapIntensity: 1.5,
})

const rimMat = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#c0c0c0'),
  metalness: 0.95,
  roughness: 0.05,
  envMapIntensity: 2,
})

const electricBlueMat = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#00d4ff'),
  transparent: true,
  opacity: 0.7,
})

const redMat = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#ff0000'),
  transparent: true,
  opacity: 0.6,
})

const greenMat = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#00ff00'),
  transparent: true,
  opacity: 0.6,
})

const oilMat = new THREE.MeshBasicMaterial({
  color: new THREE.Color('#8B4513'),
  transparent: true,
  opacity: 0.7,
})

const glassMat = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#87ceeb'),
  metalness: 0,
  roughness: 0,
  transmission: 0.9,
  opacity: 0.7,
  transparent: true,
})

function EngineBlock() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.6]} />
        <primitive object={engineBlockMat} attach="material" />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <Piston position={[-0.4, 0.2, 0]} />
      <Piston position={[0.4, 0.2, 0]} />
      <Piston position={[-0.4, -0.2, 0]} />
      <Piston position={[0.4, -0.2, 0]} />
    </group>
  )
}

function Piston({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 5) * 0.02
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 32]} />
        <primitive object={aluminumMat} attach="material" />
      </mesh>
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.1, 32]} />
        <primitive object={steelMat} attach="material" />
      </mesh>
    </group>
  )
}

function Turbocharger({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 3
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.4, 32]} />
        <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.05} emissive="#00d4ff" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.25]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[0, 0, -0.25]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function Alternator({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.3, 32]} />
        <primitive object={aluminumMat} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0.15]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.1, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function Radiator({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#777777" metalness={0.7} roughness={0.3} />
      </mesh>
      {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[-0.12 + i * 0.06, 0, 0.06]} castShadow>
          <boxGeometry args={[0.02, 0.18, 0.01]} />
          <primitive object={chromeMat} attach="material" />
        </mesh>
      ))}
    </group>
  )
}

function SparkPlug({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshStandardMaterial) {
      ref.current.material.emissiveIntensity =
        0.5 + Math.sin(state.clock.elapsedTime * 10) * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position} castShadow>
      <cylinderGeometry args={[0.02, 0.02, 0.15, 16]} />
      <meshStandardMaterial color="#c0c0c0" metalness={0.95} roughness={0.05} emissive="#ffffff" emissiveIntensity={0.3} />
    </mesh>
  )
}

function OilFilter({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.3, 32]} />
        <meshStandardMaterial color="#555555" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function AlignmentMachine() {
  return (
    <group>
      <mesh position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.4, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.5, 0.1]} castShadow>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.1} emissive="#00d4ff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

function WheelWithTire({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 2
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <torusGeometry args={[0.3, 0.1, 32, 64]} />
        <primitive object={tireMat} attach="material" />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
        <primitive object={rimMat} attach="material" />
      </mesh>
      {[0, 1, 2, 3, 4].map((spoke) => {
        const angle = (spoke / 5) * Math.PI * 2
        return (
          <mesh
            key={spoke}
            position={[Math.cos(angle) * 0.08, Math.sin(angle) * 0.08, 0]}
            castShadow
          >
            <boxGeometry args={[0.02, 0.2, 0.01]} />
            <primitive object={rimMat} attach="material" />
          </mesh>
        )
      })}
    </group>
  )
}

function LaserBeam({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshBasicMaterial) {
      ref.current.material.opacity =
        0.3 + Math.sin(state.clock.elapsedTime * 5) * 0.2
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <cylinderGeometry args={[0.01, 0.01, 2, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  )
}

function BrakeRotor({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 2
    }
  })
  return (
    <mesh ref={ref} position={position} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.3, 0.3, 0.05, 64]} />
      <primitive object={chromeMat} attach="material" />
    </mesh>
  )
}

function BrakePad({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.1, 0.2, 0.12]} />
      <primitive object={steelMat} attach="material" />
    </mesh>
  )
}

function BrakeCaliper({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.1, 0.2]} />
        <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.12, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.15, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[-0.12, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.15, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function WheelHub({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.1, 0.1, 0.08, 32]} />
      <primitive object={chromeMat} attach="material" />
    </mesh>
  )
}

function OilPan({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.3, 0.3, 32]} />
        <primitive object={steelMat} attach="material" />
      </mesh>
      <mesh position={[0, -0.15, 0]} castShadow>
        <boxGeometry args={[0.3, 0.1, 0.2]} />
        <primitive object={steelMat} attach="material" />
      </mesh>
    </group>
  )
}

function OilDrain({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.05, 0.05, 0.3, 16]} />
      <primitive object={steelMat} attach="material" />
    </mesh>
  )
}

function OilFlow({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshBasicMaterial) {
      ref.current.material.opacity =
        0.4 + Math.sin(state.clock.elapsedTime * 3) * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
      <primitive object={oilMat} attach="material" />
    </mesh>
  )
}

function EngineBlockMini({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[1.0, 0.5, 0.4]} />
      <primitive object={engineBlockMat} attach="material" />
    </mesh>
  )
}

function ShockAbsorber({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.8, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, -0.4, 0]} castShadow>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function CoilSpring({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <torusGeometry args={[0.12, 0.04, 32, 64]} />
      <primitive object={chromeMat} attach="material" />
    </mesh>
  )
}

function ControlArm({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.6, 0.1, 0.05]} />
      <primitive object={steelMat} attach="material" />
    </mesh>
  )
}

function SteeringRack({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.5, 0.1, 0.2]} />
      <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
    </mesh>
  )
}

function TransmissionCase() {
  return (
    <group>
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[0, -0.7, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function Gear({ position, size, teeth }: { position: [number, number, number]; size: number; teeth: number }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 2
    }
  })
  return (
    <mesh ref={ref} position={position} castShadow>
      <cylinderGeometry args={[size, size, 0.1, teeth]} />
      <primitive object={steelMat} attach="material" />
    </mesh>
  )
}

function Clutch({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 3
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.03]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function Differential({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 1.5
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
      </mesh>
      <mesh position={[0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[-0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function Battery({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.2, 0.15]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.12, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.15, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
      <mesh position={[-0.12, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.15, 16]} />
        <primitive object={chromeMat} attach="material" />
      </mesh>
    </group>
  )
}

function ECU({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.2, 0.15, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.03]} castShadow>
        <planeGeometry args={[0.15, 0.1]} />
        <meshBasicMaterial color="#00ff00" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function CurrentFlow({ position, target }: { position: [number, number, number]; target: [number, number, number] }) {
  const direction = [
    target[0] - position[0],
    target[1] - position[1],
    target[2] - position[2],
  ]
  const length = Math.sqrt(
    direction[0] ** 2 + direction[1] ** 2 + direction[2] ** 2
  )
  const midpoint: [number, number, number] = [
    (position[0] + target[0]) / 2,
    (position[1] + target[1]) / 2,
    (position[2] + target[2]) / 2,
  ]
  return (
    <mesh position={midpoint}>
      <cylinderGeometry args={[0.01, 0.01, length, 8]} />
      <primitive object={electricBlueMat} attach="material" />
    </mesh>
  )
}

function Dashboard({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.1, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <planeGeometry args={[0.4, 0.15]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
      </mesh>
      <Speedometer position={[-0.15, 0.02, 0]} />
      <Speedometer position={[0.15, 0.02, 0]} />
    </group>
  )
}

function Speedometer({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5
    }
  })
  return (
    <group position={position}>
      <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.03, 0.05, 32]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}
