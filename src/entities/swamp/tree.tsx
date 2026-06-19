import { useMemo } from 'react'
import { BufferAttribute, Color, CylinderGeometry } from 'three'
import { RigidBody, CuboidCollider } from '@react-three/rapier'

const BARK_COLOR = '#4a5248'
const LEAF_COLOR = '#2a4a18'
const LEAF_LIGHT = '#2a4a18'

function makeTrunkGeo(
  topR: number,
  botR: number,
  h: number,
  applyGradient = false,
) {
  const geo = new CylinderGeometry(topR, botR, h, 8, 16)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const bark = new Color(BARK_COLOR)
  const black = new Color(0x000000)
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    const t = applyGradient ? Math.min(1, (y / h + 0.5) / 0.15) : 1.0
    const c = black.clone().lerp(bark, t)
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new BufferAttribute(colors, 3))
  return geo
}

export function Tree({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
  lean = [0, 0] as [number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  lean?: [number, number]
}) {
  const s = scale
  const trunkH = 1.148 * s // lower trunk up to split (1.275 * 0.9)
  const trunkR = 0.055 * s
  const trunkTopR = 0.038 * s

  // Two upper branches — lean outward from the split
  const b1 = {
    leanX: 0.22,
    leanZ: 0.05,
    h: 1.071 * s,
    botR: trunkTopR,
    topR: 0.022 * s,
  }
  const b2 = {
    leanX: -0.18,
    leanZ: -0.06,
    h: 0.995 * s,
    botR: trunkTopR,
    topR: 0.02 * s,
  }

  // Leaf offsets in branch-local space (tip is at y=h inside the branch group)
  const leaves1 = [
    { dx: 0.0, dy: 0.0, dz: 0.0, r: 0.25, color: LEAF_COLOR },
    { dx: 0.12, dy: -0.04, dz: 0.05, r: 0.2, color: LEAF_LIGHT },
    { dx: -0.11, dy: -0.05, dz: 0.08, r: 0.2, color: LEAF_COLOR },
  ].map((l) => ({ ...l, dx: l.dx * s, dy: l.dy * s, dz: l.dz * s, r: l.r * s }))

  const leaves2 = [
    { dx: 0.0, dy: 0.0, dz: 0.0, r: 0.24, color: LEAF_COLOR },
    { dx: -0.12, dy: -0.04, dz: 0.06, r: 0.21, color: LEAF_LIGHT },
    { dx: 0.09, dy: -0.05, dz: -0.1, r: 0.19, color: LEAF_COLOR },
  ].map((l) => ({ ...l, dx: l.dx * s, dy: l.dy * s, dz: l.dz * s, r: l.r * s }))

  const trunkGeo = useMemo(
    () => makeTrunkGeo(trunkTopR, trunkR, trunkH, true),
    [trunkTopR, trunkR, trunkH],
  )
  const b1Geo = useMemo(
    () => makeTrunkGeo(b1.topR, b1.botR, b1.h),
    [b1.topR, b1.botR, b1.h],
  )
  const b2Geo = useMemo(
    () => makeTrunkGeo(b2.topR, b2.botR, b2.h),
    [b2.topR, b2.botR, b2.h],
  )

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider
          args={[trunkR, trunkH / 2, trunkR]}
          position={[0, trunkH / 2, 0]}
        />
        {/* Lean group — trunk and branches share the same lean transform */}
        <group rotation={[lean[0], 0, lean[1]]}>
          {/* Straight lower trunk */}
          <mesh castShadow receiveShadow position={[0, trunkH / 2, 0]}>
            <primitive object={trunkGeo} />
            <meshStandardMaterial vertexColors roughness={0.9} metalness={0} />
          </mesh>

          {/* Branch 1 with leaves at tip */}
          <group position={[0, trunkH, 0]} rotation={[b1.leanX, 0, b1.leanZ]}>
            <mesh castShadow receiveShadow position={[0, b1.h / 2, 0]}>
              <primitive object={b1Geo} />
              <meshStandardMaterial
                vertexColors
                roughness={0.9}
                metalness={0}
              />
            </mesh>
            {leaves1.map((l, i) => (
              <mesh key={i} castShadow position={[l.dx, b1.h + l.dy, l.dz]}>
                <sphereGeometry args={[l.r, 5, 4]} />
                <meshStandardMaterial
                  color={l.color}
                  roughness={1}
                  metalness={0}
                />
              </mesh>
            ))}
          </group>

          {/* Branch 2 with leaves at tip */}
          <group position={[0, trunkH, 0]} rotation={[b2.leanX, 0, b2.leanZ]}>
            <mesh castShadow receiveShadow position={[0, b2.h / 2, 0]}>
              <primitive object={b2Geo} />
              <meshStandardMaterial
                vertexColors
                roughness={0.9}
                metalness={0}
              />
            </mesh>
            {leaves2.map((l, i) => (
              <mesh key={i} castShadow position={[l.dx, b2.h + l.dy, l.dz]}>
                <sphereGeometry args={[l.r, 5, 4]} />
                <meshStandardMaterial
                  color={l.color}
                  roughness={1}
                  metalness={0}
                />
              </mesh>
            ))}
          </group>
        </group>{' '}
        {/* end lean group */}
      </group>
    </RigidBody>
  )
}

const OFFSETS: [number, number, number][] = [
  [0, 0, 0],
  [0.5, 0, -0.4],
  [-0.45, 0, -0.35],
]
const SCALES = [1.0, 0.88, 1.05]
const LEANS: [number, number][] = [
  [0.02, 0.01],
  [-0.03, 0.02],
  [0.01, -0.03],
]

export function Trees({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}) {
  return (
    <group position={position} rotation={rotation}>
      {OFFSETS.map((off, i) => {
        return (
          <Tree
            key={i}
            position={[off[0], off[1], off[2]]}
            scale={SCALES[i]}
            lean={LEANS[i]}
          />
        )
      })}
    </group>
  )
}

export default Tree
