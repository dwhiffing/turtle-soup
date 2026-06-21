import { RigidBody, CuboidCollider } from '@react-three/rapier'
import React from 'react'

export function Bed({ position }: { position: [number, number, number] }) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} scale={[0.9, 0.9, 0.9]}>
        <CuboidCollider args={[0.43, 0.2, 0.8]} position={[0, 0, 0.1]} />
        {/* Frame - footboard */}
        <mesh position={[0, 0.21, 1.04]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.42, 0.06]} />
          <meshStandardMaterial color="#8d7a53" roughness={0.55} />
        </mesh>
        {/* Frame - headboard */}
        <mesh position={[0, 0.3, -0.52]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.6, 0.07]} />
          <meshStandardMaterial color="#8d7a53" roughness={0.55} />
        </mesh>

        {/* Side rails */}
        <mesh position={[-0.42, 0.13, 0.26]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 0.08, 1.6]} />
          <meshStandardMaterial color="#8d7a53" roughness={0.55} />
        </mesh>
        <mesh position={[0.42, 0.13, 0.26]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 0.08, 1.6]} />
          <meshStandardMaterial color="#8d7a53" roughness={0.55} />
        </mesh>

        {/* Mattress */}
        <mesh position={[0, 0.21, 0.26]} castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.09, 1.45]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.95} />
        </mesh>
        {/* Comforter / duvet - blue spotted */}
        <mesh position={[0, 0.268, 0.28]} castShadow receiveShadow>
          <boxGeometry args={[0.82, 0.035, 1.4]} />
          <meshStandardMaterial color="#d0e8f8" roughness={0.98} />
        </mesh>

        {/* Pillows */}
        <Pillow position={[-0.2, 0.3, -0.25]} />
        <Pillow position={[0.2, 0.3, -0.25]} />
        {/* Stuffed animal on bed */}
        <StuffedAnimal
          position={[0.0, 0.3, 0.0]}
          rotation={[-1.5, -1.5, -0.15]}
        />
      </group>
    </RigidBody>
  )
}
function Pillow({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0.2, 0, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.34, 0.1, 0.22]} />
      <meshStandardMaterial color="#b8d8f0" roughness={0.95} />
    </mesh>
  )
}
function StuffedAnimal({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  // Simple bear shape
  return (
    <group position={position} rotation={rotation} scale={0.55}>
      {/* Body */}
      <mesh castShadow>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color="#9a8878" roughness={0.95} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.17, 0]} castShadow>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial color="#9a8878" roughness={0.95} />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.06, 0.24, 0]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#9a8878" roughness={0.95} />
      </mesh>
      <mesh position={[0.06, 0.24, 0]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#9a8878" roughness={0.95} />
      </mesh>
      {/* Snout */}
      <mesh position={[0, 0.155, 0.08]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#b8a898" roughness={0.95} />
      </mesh>
    </group>
  )
}
