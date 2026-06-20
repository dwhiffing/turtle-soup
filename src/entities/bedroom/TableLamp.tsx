import React from 'react'

export function TableLamp({
  position,
}: {
  position: [number, number, number]
}) {
  return (
    <group position={position}>
      {/* Base */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.04, 10]} />
        <meshStandardMaterial color="#d3b81d" roughness={0.5} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
        <meshStandardMaterial color="#c9c01b" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Shade outer */}
      <mesh
        position={[0, 0.32, 0]}
        rotation={[-0.02, 0, 0]}
        castShadow
        receiveShadow>
        <cylinderGeometry args={[0.072, 0.102, 0.2, 12, 1, true]} />
        <meshStandardMaterial color="#e8d090" roughness={0.7} side={2} />
      </mesh>
      {/* Shade inner - slightly smaller, faces inward to block light from inside */}

      {/* Bulb glow */}
      <pointLight
        castShadow
        color="#ca9e53"
        distance={10}
        intensity={0.1}
        shadow-bias={-0.00001}
        position={[-0.03, 0.28, 0]}
        shadow-camera-near={0.01}
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight
        castShadow
        color="#ca9e53"
        distance={10}
        intensity={0.1}
        shadow-bias={-0.00001}
        position={[0.03, 0.28, 0]}
        shadow-camera-near={0.01}
        shadow-mapSize={[2048, 2048]}
      />
    </group>
  )
}
