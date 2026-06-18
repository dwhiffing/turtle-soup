import { CuboidCollider, RigidBody } from '@react-three/rapier'

const COVER_COLOR = '#7d418f'
const COVER_DARK = '#3d1a08'
const PAGE_COLOR = '#e8e0cc'
const BOOKMARK_COLOR = '#8b1a1a'

export function Book({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale * 0.25
  const w = 0.18 * s // half-width (spine to fore-edge)
  const h = 0.03 * s // half-height (thickness)
  const d = 0.24 * s // half-depth (head to tail)
  const coverThick = 0.004 * s
  const spineW = 0.012 * s
  const bmW = 0.018 * s // bookmark width half
  const bmStick = 0.2 * s // how far bookmark sticks out

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider args={[w, h, d]} position={[0, h, 0]} />

        {/* Pages block */}
        <mesh position={[spineW / 2, h, 0]}>
          <boxGeometry
            args={[
              w * 2 - spineW - coverThick,
              h * 2 - coverThick * 2,
              d * 2 - coverThick * 2,
            ]}
          />
          <meshStandardMaterial
            color={PAGE_COLOR}
            roughness={1}
            metalness={0}
          />
        </mesh>

        {/* Top cover */}
        <mesh
          castShadow
          receiveShadow
          position={[spineW / 2, h * 2 - coverThick / 2, 0]}>
          <boxGeometry args={[w * 2 - spineW, coverThick, d * 2]} />
          <meshStandardMaterial
            color={COVER_COLOR}
            roughness={0.8}
            metalness={0}
          />
        </mesh>

        {/* Bottom cover */}
        <mesh position={[spineW / 2, coverThick / 2, 0]}>
          <boxGeometry args={[w * 2 - spineW, coverThick, d * 2]} />
          <meshStandardMaterial
            color={COVER_COLOR}
            roughness={0.8}
            metalness={0}
          />
        </mesh>

        {/* Spine */}
        <mesh position={[-(w - spineW / 2), h, 0]}>
          <boxGeometry args={[spineW, h * 2, d * 2]} />
          <meshStandardMaterial
            color={COVER_DARK}
            roughness={0.75}
            metalness={0}
          />
        </mesh>

        {/* Bookmark — sticks out from head (front edge, +z) */}
        <mesh castShadow position={[-0.03, h * 2 - bmStick / 8, -0.06]}>
          <boxGeometry args={[bmW * 3, bmW / 4, bmStick]} />
          <meshStandardMaterial
            color={BOOKMARK_COLOR}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

export default Book
