import { RigidBody, CuboidCollider } from '@react-three/rapier'
import React from 'react'

export function Dresser({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider args={[0.33, 0.3, 0.15]} position={[0, 0.2, 0.1]} />
        {/* Main body */}
        <mesh position={[0, 0.25, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.5, 0.2]} />
          <meshStandardMaterial color="#daba7e" roughness={0.65} />
        </mesh>
      </group>
    </RigidBody>
  )
}
