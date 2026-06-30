export function Light({
  position = [0, 0, 0],
  color,
  intensity = 4,
  distance = 5,
}: {
  position?: [number, number, number]
  color?: string
  intensity?: number
  distance?: number
}) {
  return (
    <group position={[position[0], position[1], position[2]]}>
      <pointLight
        castShadow
        receiveShadow
        distance={distance}
        intensity={intensity}
        color={color ?? '#aa993a'}
        shadow-bias={-0.01}
      />

      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.03, 32]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
      </mesh>
    </group>
  )
}

export default Light
