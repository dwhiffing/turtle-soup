import { CuboidCollider, RigidBody } from '@react-three/rapier'

const WOOD_COLOR = '#8B6914'
const WOOD_DARK = '#6B4F0E'

export function FoldingChair({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale * 0.5
  const seatW = 0.22 * s // half-width of seat
  const seatD = 0.2 * s // half-depth of seat
  const seatY = 0.34 * s // height of seat surface off ground
  const legR = 0.012 * s // leg thickness (half)
  const backTopY = 0.75 * s // top of backrest
  const slats = 3

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider
          position={[0, seatY / 2, 0]}
          args={[seatW, seatY / 2, seatD]}
        />

        {/* Seat slats */}
        {Array.from({ length: slats }).map((_, i) => {
          const t = i / (slats - 1)
          const z = 0.05 + (-seatD + t * seatD * 1.3)
          return (
            <mesh
              key={`slat-${i}`}
              castShadow
              receiveShadow
              position={[0, seatY, z]}>
              <boxGeometry
                args={[seatW * 2, 0.014 * s, (seatD * 2) / slats - 0.03 * s]}
              />
              <meshStandardMaterial
                color={WOOD_COLOR}
                roughness={0.9}
                metalness={0}
              />
            </mesh>
          )
        })}

        {/* Front legs — two short posts from ground to seat */}
        {[-1, 1].map((side) => (
          <mesh
            key={`fl-${side}`}
            castShadow
            receiveShadow
            position={[side * (seatW - legR), seatY / 2, seatD - legR]}>
            <boxGeometry args={[legR * 2, seatY, legR * 2]} />
            <meshStandardMaterial
              color={WOOD_DARK}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
        ))}

        {/* Back legs — tall posts from ground up through backrest */}
        {[-1, 1].map((side) => (
          <mesh
            key={`bl-${side}`}
            castShadow
            receiveShadow
            position={[side * (seatW - legR), backTopY / 2, -(seatD - legR)]}>
            <boxGeometry args={[legR * 2, backTopY, legR * 2]} />
            <meshStandardMaterial
              color={WOOD_DARK}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
        ))}

        {/* Back slat — single wide panel */}
        <mesh
          castShadow
          receiveShadow
          position={[0, backTopY * 0.85, -(seatD - legR * 2)]}>
          <boxGeometry
            args={[seatW * 2 - legR * 4, backTopY * 0.2, 0.014 * s]}
          />
          <meshStandardMaterial
            color={WOOD_COLOR}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

export default FoldingChair
