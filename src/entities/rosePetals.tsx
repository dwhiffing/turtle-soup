import { useMemo } from 'react'
import { RigidBody } from '@react-three/rapier'
import { Shape } from 'three'

function makePetalShape(w: number, h: number): Shape {
  const shape = new Shape()
  // Pointed oval: wide in the middle, tapered at both ends
  shape.moveTo(0, -h / 2)
  shape.bezierCurveTo(w / 2, -h / 4, w / 2, h / 4, 0, h / 2)
  shape.bezierCurveTo(-w / 2, h / 4, -w / 2, -h / 4, 0, -h / 2)
  return shape
}

const PETAL_COLORS = ['#c0392b', '#e74c3c', '#a93226', '#d35400', '#cb4335']

type PetalData = {
  x: number
  z: number
  rotZ: number
  color: string
  scale: number
}

function generatePetals(
  count: number,
  radius: number,
  seed: number,
): PetalData[] {
  const petals: PetalData[] = []
  let s = seed
  const rng = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }

  for (let i = 0; i < count; i++) {
    const r = rng() * radius
    const angle = rng() * Math.PI * 2
    petals.push({
      x: Math.cos(angle) * r,
      z: Math.sin(angle) * r,
      rotZ: rng() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(rng() * PETAL_COLORS.length)],
      scale: 0.7 + rng() * 0.6,
    })
  }
  return petals
}

export function RosePetals({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  petalCount = 40,
  radius = 0.35,
  seed,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number]
  petalCount?: number
  radius?: number
  seed?: number
}) {
  const resolvedSeed = seed ?? Math.round(position[0] * 1000 + position[2] * 37)
  const petals = generatePetals(petalCount, radius, resolvedSeed)
  const petalShape = useMemo(() => makePetalShape(0.04, 0.05), [])

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} scale={scale}>
        {petals.map((p, i) => (
          <mesh
            key={i}
            position={[p.x, 0.002, p.z]}
            rotation={[-Math.PI / 2, 0, p.rotZ]}
            scale={p.scale}
            receiveShadow>
            <shapeGeometry args={[petalShape]} />
            <meshStandardMaterial
              color={p.color}
              roughness={0.8}
              metalness={0}
              transparent
              opacity={1}
            />
          </mesh>
        ))}
      </group>
    </RigidBody>
  )
}

export default RosePetals
