import { roomHeight } from './room'

export function Light({
  position = [0, 0, 0],
  color,
}: {
  position?: [number, number, number]
  color?: string
}) {
  return (
    <group position={[position[0], roomHeight - 0.1, position[2]]}>
      <pointLight
        castShadow
        receiveShadow
        distance={5}
        intensity={50}
        color={color ?? '#936a1e'}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.03, 32]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
      </mesh>
    </group>
  )
}

export default Light
