import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useWoodTexture } from './woodTexture'

// Shelf unit with 3 shelves, each holding 2 barrels
export function BarrelRack({
  position,
  rotation,
  mirrorX = false,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  mirrorX?: boolean
}) {
  const scaleX = mirrorX ? -1 : 1
  // back panel: 0.8w × 1.5h, grain runs vertically — repeat ~3×5
  const panelTex = useWoodTexture(1, 2)

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} scale={[scaleX, 1, 1]}>
        <CuboidCollider position={[0, 0.75, 0]} args={[0.4, 0.7, 0.3]} />

        {/* Back panel */}
        <mesh position={[0, 0.8, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.8, 1.5, 0.04]} />
          <meshStandardMaterial
            map={panelTex.map}
            normalMap={panelTex.normalMap}
            color="#a2a490"
            roughness={0.9}
          />
        </mesh>

        {/* Shelf boards */}
        <ShelfBoard position={[0, 0.08, 0.1]} />
        <ShelfBoard position={[0, 0.37, 0.1]} />
        <ShelfBoard position={[0, 0.69, 0.1]} />
        <ShelfBoard position={[0, 1.54, 0.1]} />
        <ShelfBoard position={[0, 0.98, 0.1]} />
        <ShelfBoard position={[0, 1.27, 0.1]} />

        {/* Vertical uprights */}
        <Upright x={-0.4} />
        <Upright x={0.4} />

        {/* Barrels — capRotation in multiples of π/3, no two adjacent barrels share the same */}
        <Barrel
          position={[-0.25, 0.2, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(0 * Math.PI) / 3}
        />
        <Barrel
          position={[0, 0.2, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(2 * Math.PI) / 3}
        />
        <Barrel
          position={[0.25, 0.2, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(4 * Math.PI) / 3}
        />

        <Barrel
          position={[-0.25, 0.5, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(1 * Math.PI) / 3}
        />
        <Barrel
          position={[0, 0.5, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(3 * Math.PI) / 3}
        />
        <Barrel
          position={[0.25, 0.5, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(5 * Math.PI) / 3}
        />

        <Barrel
          position={[-0.25, 0.8, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(2 * Math.PI) / 3}
        />
        <Barrel
          position={[0, 0.8, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(4 * Math.PI) / 3}
        />
        <Barrel
          position={[0.25, 0.8, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(0 * Math.PI) / 3}
        />

        <Barrel
          position={[-0.25, 1.1, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(3 * Math.PI) / 3}
        />
        <Barrel
          position={[0, 1.1, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(5 * Math.PI) / 3}
        />
        <Barrel
          position={[0.25, 1.1, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(1 * Math.PI) / 3}
        />

        <Barrel
          position={[-0.25, 1.4, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(4 * Math.PI) / 3}
        />
        <Barrel
          position={[0, 1.4, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(0 * Math.PI) / 3}
        />
        <Barrel
          position={[0.25, 1.4, 0]}
          rotation={[1.55, -0.55, -0.01]}
          capRotation={(2 * Math.PI) / 3}
        />
      </group>
    </RigidBody>
  )
}

function ShelfBoard({ position }: { position: [number, number, number] }) {
  // top face: 0.8w × 0.28d — grain runs along width, ~3 tiles wide, ~1 deep
  const tex = useWoodTexture(2.5, 1)
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={[0.8, 0.04, 0.28]} />
      <meshStandardMaterial
        map={tex.map}
        color="#b2aa6c"
        normalMap={tex.normalMap}
        roughness={0.85}
      />
    </mesh>
  )
}

function Upright({ x }: { x: number }) {
  // front face: 0.04w × 1.5h — grain runs vertically, ~1 tile wide, ~5 tall
  const tex = useWoodTexture(0.4, 2)
  return (
    <mesh position={[x, 0.8, 0.1]} receiveShadow castShadow>
      <boxGeometry args={[0.04, 1.5, 0.28]} />
      <meshStandardMaterial
        map={tex.map}
        color="#b2aa6c"
        normalMap={tex.normalMap}
        roughness={1}
        metalness={0.3}
      />
    </mesh>
  )
}

// 6 trapezoidal side panels around a hex + top/bottom caps
function Barrel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  capRotation = 0,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  capRotation?: number
}) {
  const h = 0.28
  const rEnd = 0.08 // radius at top and bottom
  const rMid = 0.115 // radius at widest (flat middle band)
  const hEnd = h * 0.28 // height of each angled end section
  const hMid = h * 0.44 // height of flat middle section

  // 6 staves around circumference, repeat 6× horizontally so each face = 1 plank
  const woodTex = useWoodTexture(2.7, 0.4)
  // caps: texture mapped flat across ~0.16m diameter, ~0.5 tile across
  const capTex = useWoodTexture(0.5, 0.5)

  return (
    <group position={position} rotation={rotation}>
      {/* Bottom angled section: rEnd -> rMid */}
      <mesh castShadow receiveShadow position={[0, hEnd * 0.5, 0]}>
        <cylinderGeometry args={[rMid, rEnd, hEnd, 6, 1]} />
        <meshStandardMaterial
          map={woodTex.map}
          normalMap={woodTex.normalMap}
          color="#d5c888"
          roughness={0.85}
          flatShading
        />
      </mesh>
      {/* Flat middle section */}
      <mesh castShadow receiveShadow position={[0, hEnd + hMid * 0.5, 0]}>
        <cylinderGeometry args={[rMid, rMid, hMid, 6, 1]} />
        <meshStandardMaterial
          map={woodTex.map}
          normalMap={woodTex.normalMap}
          color="#d5c888"
          roughness={0.85}
          flatShading
        />
      </mesh>
      {/* Top angled section: rMid -> rEnd */}
      <mesh
        castShadow
        receiveShadow
        position={[0, hEnd + hMid + hEnd * 0.5, 0]}>
        <cylinderGeometry args={[rEnd, rMid, hEnd, 6, 1]} />
        <meshStandardMaterial
          map={woodTex.map}
          normalMap={woodTex.normalMap}
          color="#d5c888"
          roughness={0.85}
          flatShading
        />
      </mesh>

      {/* Bottom cap */}
      <mesh
        receiveShadow
        position={[0, 0.282, 0]}
        rotation={[-Math.PI / 2, 0, capRotation + Math.PI / 6]}>
        <circleGeometry args={[rEnd, 6]} />
        <meshStandardMaterial
          map={capTex.map}
          normalMap={capTex.normalMap}
          color="#d5c888"
          roughness={0.9}
          side={2}
        />
      </mesh>

      {/* Hoops at each join */}
      <BarrelHoop position={[0, hEnd + 0.01, 0]} radius={rMid} />
      <BarrelHoop position={[0, hEnd + hMid - 0.01, 0]} radius={rMid} />
      <BarrelHoop
        position={[0, hEnd + hMid + 0.066, 0]}
        radius={rMid - 0.034}
      />
    </group>
  )
}

function BarrelHoop({
  position,
  radius = 0.092,
}: {
  position: [number, number, number]
  radius?: number
}) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={[radius + 0.005, radius + 0.005, 0.024, 6, 10]} />
      <meshStandardMaterial color="#6a6ab6" roughness={0.75} metalness={0.9} />
    </mesh>
  )
}
