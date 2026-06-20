import React from 'react'

export function BedroomWindow({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.96, 0.06]} />
        <meshStandardMaterial color="#c8a055" roughness={0.6} />
      </mesh>
      {/* Horizontal blind slats */}
      {[-0.34, -0.22, -0.1, 0.02, 0.14, 0.26, 0.38].map((y) => (
        <mesh key={y} position={[0, y, 0.04]}>
          <boxGeometry args={[0.7, 0.1, 0.008]} />
          <meshStandardMaterial color="#d1dfe5" roughness={0.6} />
        </mesh>
      ))}
      {/* Cross dividers */}
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[0.025, 0.86, 0.02]} />
        <meshStandardMaterial color="#c8a055" roughness={0.6} />
      </mesh>
    </group>
  )
}
