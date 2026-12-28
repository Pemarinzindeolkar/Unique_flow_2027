import { Canvas } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Mic() {
  const group = useRef()
  useFrame((_, delta) => { group.current.rotation.y += delta * 0.6 })

  const gold = { color: '#C8A24A', metalness: 0.9, roughness: 0.28 }
  const dark = { color: '#1A1713', metalness: 0.6, roughness: 0.5 }

  return (
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.7}>
      <group ref={group} rotation={[0.15, 0, 0.12]}>
        <mesh position={[0, 1.15, 0]}>
          <sphereGeometry args={[0.62, 48, 48]} />
          <meshStandardMaterial {...gold} />
        </mesh>
        <mesh position={[0, 1.15, 0]} scale={[1.04, 0.18, 1.04]}>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.36, 0.28, 0.5, 40]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.28, 0.2, 1.7, 40]} />
          <meshStandardMaterial {...gold} />
        </mesh>
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.14, 40]} />
          <meshStandardMaterial {...dark} />
        </mesh>
      </group>
    </Float>
  )
}

export default function MicScene() {
  return (
    <Canvas camera={{ position: [0, 0.4, 5], fov: 38 }} dpr={[1, 2]}>
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 6, 4]} angle={0.4} penumbra={1} intensity={90} color="#F3E3A8" />
      <spotLight position={[-4, 2, 3]} angle={0.5} penumbra={1} intensity={40} color="#C8A24A" />
      <pointLight position={[0, -2, 2]} intensity={8} color="#C8A24A" />
      <Mic />
      <Sparkles count={50} scale={[5, 5, 3]} size={3} speed={0.35} color="#EBD98D" opacity={0.7} />
      <ContactShadows position={[0, -2.1, 0]} opacity={0.5} scale={8} blur={2.6} far={4} />
    </Canvas>
  )
}
