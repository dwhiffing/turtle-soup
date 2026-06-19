import { useMemo } from 'react'
import { BufferAttribute, Color, CylinderGeometry } from 'three'
import { makeRng } from '../../utils/rng'

const STICK_COLOR = '#3a3a2e'
const STICK_DARK = '#1a1a12'

function makeStickGeo(topR: number, botR: number, h: number) {
  const geo = new CylinderGeometry(topR, botR, h, 5, 4)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const top = new Color(STICK_COLOR)
  const dark = new Color(STICK_DARK)
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    const t = Math.min(1, (y / h + 0.5) / 0.3)
    const c = dark.clone().lerp(top, t)
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new BufferAttribute(colors, 3))
  return geo
}

type StickData = {
  x: number
  z: number
  rotY: number
  leanX: number
  leanZ: number
  h: number
  botR: number
  topR: number
}

function generateSticks(
  count: number,
  spread: number,
  seed: number,
): StickData[] {
  const rng = makeRng(seed)

  return Array.from({ length: count }, () => {
    const h = 0.25 + rng() * 0.35
    const botR = 0.008 + rng() * 0.006
    return {
      x: (rng() - 0.5) * spread * 2,
      z: (rng() - 0.5) * spread * 2,
      rotY: rng() * Math.PI * 2,
      leanX: (rng() - 0.5) * 0.3,
      leanZ: (rng() - 0.5) * 0.3,
      h,
      botR,
      topR: botR * (0.3 + rng() * 0.3),
    }
  })
}

export function Sticks({
  position = [0, 0, 0],
  count = 7,
  spread = 0.12,
  seed = 0,
}: {
  position?: [number, number, number]
  count?: number
  spread?: number
  seed?: number
}) {
  const sticks = useMemo(
    () => generateSticks(count, spread, seed),
    [count, spread, seed],
  )
  const geos = useMemo(
    () => sticks.map((s) => makeStickGeo(s.topR, s.botR, s.h)),
    [sticks],
  )

  return (
    <group position={position}>
      {sticks.map((s, i) => (
        <mesh
          key={i}
          castShadow
          position={[s.x, s.h / 2 - 0.02, s.z]}
          rotation={[s.leanX, s.rotY, s.leanZ]}>
          <primitive object={geos[i]} />
          <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
        </mesh>
      ))}
    </group>
  )
}

const BUNDLE_OFFSETS: [number, number, number][] = [
  [0.2, 0, 0],
  [-0.2, 0, -0.3],
  [-0.3, 0, 0.2],
]

export function StickBundles({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  seed = 0,
  count = 7,
  spread = 0.1,
}) {
  return (
    <group position={position} rotation={rotation}>
      {BUNDLE_OFFSETS.map((off, i) => (
        <Sticks
          key={i}
          position={[off[0], off[1], off[2]]}
          seed={seed + i}
          count={count}
          spread={spread}
        />
      ))}
    </group>
  )
}

export default Sticks
