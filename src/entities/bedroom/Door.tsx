import React from 'react'

export function Door({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation} scale={[0.9, 0.9, 0.9]}>
      {/* Door frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.67, 2.35, 0.06]} />
        <meshStandardMaterial color="#ddc8a1" roughness={0.5} />
      </mesh>
      {/* Door panel */}
      <mesh position={[0, 0.45, 0.025]}>
        <boxGeometry args={[0.55, 1.32, 0.015]} />
        <meshStandardMaterial color="#ddc8a1" roughness={0.5} />
      </mesh>

      {/* Doorknob */}
      <mesh position={[0.23, 0.6, 0.08]} castShadow>
        <sphereGeometry args={[0.03, 10, 10]} />
        <meshStandardMaterial color="#d2ca6f" roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Door frame surround */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.73, 0.06, 0.04]} />
        <meshStandardMaterial color="#ddc8a1" roughness={0.5} />
      </mesh>
    </group>
  )
}
