import { useMemo } from 'react'
import { RigidBody } from '@react-three/rapier'
import { BufferAttribute, BufferGeometry, Color } from 'three'
import { makeRng } from '../../utils/rng'

const NOTCH_ANGLE = 0.38
const RINGS = 8
const SEGMENTS = 32

function makeLilyPadGeo(
  r: number,
  centerHex: string,
  edgeHex: string,
): BufferGeometry {
  const center = new Color(centerHex)
  const edge = new Color(edgeHex)

  const notchStart = Math.PI / 2 + NOTCH_ANGLE / 2
  const notchEnd = Math.PI / 2 - NOTCH_ANGLE / 2 + Math.PI * 2

  const positions: number[] = []
  const colors: number[] = []
  const indices: number[] = []

  // Build concentric rings of vertices
  // ring 0 = center point, rings 1..RINGS = perimeter rings
  const getIdx = (ring: number, seg: number) => {
    if (ring === 0) return 0
    return 1 + (ring - 1) * SEGMENTS + seg
  }

  // Center vertex
  const cc = center.clone()
  positions.push(0, 0, 0)
  colors.push(cc.r, cc.g, cc.b)

  for (let ring = 1; ring <= RINGS; ring++) {
    const rr = (ring / RINGS) * r
    const t = Math.pow(ring / RINGS, 1.5)
    const c = center.clone().lerp(edge, t)
    for (let seg = 0; seg < SEGMENTS; seg++) {
      const angle = notchStart + (seg / SEGMENTS) * (notchEnd - notchStart)
      positions.push(Math.cos(angle) * rr, Math.sin(angle) * rr, 0)
      colors.push(c.r, c.g, c.b)
    }
  }

  // Triangles from center to ring 1 (no wrap on last segment — notch stays open)
  for (let seg = 0; seg < SEGMENTS - 1; seg++) {
    const a = getIdx(1, seg)
    const b = getIdx(1, seg + 1)
    indices.push(0, a, b)
  }

  // Triangles between rings (no wrap)
  for (let ring = 1; ring < RINGS; ring++) {
    for (let seg = 0; seg < SEGMENTS - 1; seg++) {
      const a = getIdx(ring, seg)
      const b = getIdx(ring, seg + 1)
      const c = getIdx(ring + 1, seg)
      const d = getIdx(ring + 1, seg + 1)
      indices.push(a, c, b)
      indices.push(b, c, d)
    }
  }

  const geo = new BufferGeometry()
  geo.setAttribute(
    'position',
    new BufferAttribute(new Float32Array(positions), 3),
  )
  geo.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// Desaturated olive-greens
const PAD_CENTER_COLORS = [
  '#293320',
  '#231b2d',
  '#2e371d',
  '#26321e',
  '#202c18',
]
const PAD_EDGE_COLORS = ['#192213', '#16200d', '#1c2516', '#171f11', '#141b0b']

const PAD_RADIUS = 0.1
const PAD_SPACING = PAD_RADIUS * 2.4

type PadData = {
  x: number
  z: number
  rotY: number
  colorIdx: number
  tilt: number
}

function generatePads(count: number, radius: number, seed: number): PadData[] {
  const pads: PadData[] = []
  const rng = makeRng(seed)

  let attempts = 0
  while (pads.length < count && attempts < count * 40) {
    attempts++
    const r = Math.sqrt(rng()) * Math.max(0, radius - PAD_RADIUS)
    const angle = rng() * Math.PI * 2
    const x = Math.cos(angle) * r
    const z = Math.sin(angle) * r

    const overlaps = pads.some(
      (p) => Math.hypot(p.x - x, p.z - z) < PAD_SPACING,
    )
    if (overlaps) continue

    pads.push({
      x,
      z,
      rotY: rng() * Math.PI * 2,
      colorIdx: Math.floor(rng() * PAD_CENTER_COLORS.length),
      tilt: (rng() - 0.5) * 0.08,
    })
  }
  return pads
}

export function LilyPads({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  padCount = 6,
  radius = 0.8,
  seed,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number]
  padCount?: number
  radius?: number
  seed?: number
}) {
  const resolvedSeed = useMemo(
    () => seed ?? Math.round(position[0] * 1000 + position[2] * 37),
    [seed, position[0], position[2]],
  )
  const pads = useMemo(
    () => generatePads(padCount, radius, resolvedSeed),
    [padCount, radius, resolvedSeed],
  )
  const geos = useMemo(
    () =>
      pads.map((p) =>
        makeLilyPadGeo(
          PAD_RADIUS,
          PAD_CENTER_COLORS[p.colorIdx],
          PAD_EDGE_COLORS[p.colorIdx],
        ),
      ),
    [pads],
  )

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {pads.map((p, i) => (
        <mesh
          key={i}
          position={[p.x, 0.02, p.z]}
          rotation={[-Math.PI / 2 + p.tilt, 0, p.rotY]}
          receiveShadow>
          <primitive object={geos[i]} />
          <meshStandardMaterial vertexColors roughness={0.7} metalness={0.05} />
        </mesh>
      ))}
    </group>
  )
}

export default LilyPads
