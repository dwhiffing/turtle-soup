import { CuboidCollider, RigidBody } from '@react-three/rapier'

const WOOD_COLOR = '#8B6914'
const WOOD_DARK = '#6B4F0E'

export function Table({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale * 0.5
  const topW = 0.18 * s // half-width of tabletop
  const topD = 0.18 * s // half-depth of tabletop
  const topY = 0.5 * s // height of tabletop surface
  const legR = 0.014 * s // leg half-thickness
  const slats = 4
  const slatThick = 0.016 * s
  const slatGap = (topD * 2) / slats

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider
          position={[0, topY / 2, 0]}
          args={[topW, topY / 2, topD]}
        />

        {/* Top slats */}
        {Array.from({ length: slats }).map((_, i) => {
          const t = i / (slats - 1)
          const z = -0.065 + t * topD * 1.5
          return (
            <mesh
              key={`slat-${i}`}
              castShadow
              receiveShadow
              position={[0, topY, z]}>
              <boxGeometry args={[topW * 2, slatThick, slatGap - 0.01 * s]} />
              <meshStandardMaterial
                color={WOOD_COLOR}
                roughness={0.85}
                metalness={0}
              />
            </mesh>
          )
        })}

        {/* 4 legs */}
        {([-1, 1] as const).flatMap((sx) =>
          ([-1, 1] as const).map((sz) => (
            <mesh
              key={`leg-${sx}-${sz}`}
              castShadow
              position={[sx * (topW - legR), topY / 2, sz * (topD - legR)]}>
              <boxGeometry args={[legR * 2, topY - 0.01, legR * 2]} />
              <meshStandardMaterial
                color={WOOD_DARK}
                roughness={0.95}
                metalness={0}
              />
            </mesh>
          )),
        )}

        {/* Side aprons (long sides) */}
        {([-1, 1] as const).map((sx) => (
          <mesh
            key={`apron-s-${sx}`}
            castShadow
            position={[sx * (topW - legR), topY * 0.89, 0]}>
            <boxGeometry args={[legR * 2, topY * 0.18, topD * 2 - legR * 4]} />
            <meshStandardMaterial
              color={WOOD_DARK}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
        ))}
      </group>
    </RigidBody>
  )
}

export default Table
