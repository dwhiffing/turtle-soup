// Wine rack with X-pattern diamond grid, 3 columns × 6 rows of cells

import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useWoodTexture } from './woodTexture'

// Each cell is split by two diagonal planks forming X-shaped dividers
export function WineRack({
  position,
  rotation,
  mirrorX = false,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  mirrorX?: boolean
}) {
  const scaleX = mirrorX ? -1 : 1

  const COLS = 3
  const ROWS = 6
  const PLANK = 0.025 // thickness of wood members
  const STEP_W = 0.28 // cell pitch (center-to-center of vertical dividers)
  const STEP_H = 0.26 // cell pitch (center-to-center of horizontal dividers)
  const DEPTH = 0.3 // depth of rack

  // Total size: N cells * step + one plank (the outer frame uses half-plank on each side)
  const totalW = COLS * STEP_W + PLANK
  const totalH = ROWS * STEP_H + PLANK

  // Vertical divider centers: evenly spaced by STEP_W, starting at left frame center
  // Left frame center = -totalW/2 + PLANK/2, each step adds STEP_W
  // col i divider x = -totalW/2 + PLANK/2 + i * STEP_W  (i = 0..COLS)
  // Cell center cx for col ci = midpoint between divider ci and ci+1
  const divX = (i: number) => -totalW / 2 + PLANK / 2 + i * STEP_W
  const divY = (i: number) => PLANK / 2 + i * STEP_H
  const cellCX = (ci: number) => (divX(ci) + divX(ci + 1)) / 2
  const cellCY = (ri: number) => (divY(ri) + divY(ri + 1)) / 2

  // Diagonal spans exactly from one corner intersection to the opposite
  const diagLen = Math.sqrt(STEP_W ** 2 + STEP_H ** 2)
  const angle = Math.atan2(STEP_H, STEP_W)

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} scale={[scaleX, 1, 1]}>
        <CuboidCollider position={[0, 0.75, 0]} args={[0.4, 0.7, 0.15]} />
        {/* Vertical members (left frame, interior dividers, right frame) */}
        {Array.from({ length: COLS + 1 }, (_, i) => (
          <FrameBoard
            key={`v-${i}`}
            position={[divX(i), totalH / 2, 0]}
            args={[PLANK, totalH, DEPTH]}
          />
        ))}

        {/* Horizontal members (bottom frame, interior dividers, top frame) */}
        {Array.from({ length: ROWS + 1 }, (_, i) => (
          <FrameBoard
            key={`h-${i}`}
            position={[0, divY(i), 0]}
            args={[totalW * 0.99, PLANK, DEPTH * 0.99]}
          />
        ))}

        {[0, -0.52, -1.04].map((n) => (
          <>
            <WineBottle position={[-0.03, 1.36 + n, 0]} />
            <WineBottle position={[0.09, 1.36 + n, 0]} flipped />
            <WineBottle position={[0.02, 1.1 + n, 0]} />
            <WineBottle position={[-0.08, 1.1 + n, 0]} flipped />
            <WineBottle position={[-0.04, 1.16 + n, 0]} />
            <WineBottle position={[0.09, 1.16 + n, 0]} flipped />
            <WineBottle position={[0.04, 1.21 + n, 0]} />
            <WineBottle position={[0.09, 1.26 + n, 0]} flipped />
            <WineBottle position={[-0.19, 1.1 + n, 0]} />
            <WineBottle position={[-0.29, 1.1 + n, 0]} flipped />
            <WineBottle position={[-0.24, 1.16 + n, 0]} />
            <WineBottle position={[-0.18, 1.21 + n, 0]} flipped />
            <WineBottle position={[-0.37, 1.16 + n, 0]} />
            <WineBottle position={[-0.32, 1.21 + n, 0]} flipped />
            <WineBottle position={[0.19, 1.16 + n, 0]} />
            <WineBottle position={[0.26, 1.1 + n, 0]} flipped />
            <WineBottle position={[0.37, 1.1 + n, 0]} />
            <WineBottle position={[0.25, 1.21 + n, 0]} flipped />
            <WineBottle position={[0.31, 1.26 + n, 0]} />
            <WineBottle position={[-0.02, 1.26 + n, 0]} flipped />
            <WineBottle position={[-0.26, 1.36 + n, 0]} />
            <WineBottle position={[-0.36, 1.36 + n, 0]} flipped />
            <WineBottle position={[0.19, 1.36 + n, 0]} />
            <WineBottle position={[0.3, 1.36 + n, 0]} flipped />
            <WineBottle position={[0.24, 1.41 + n, 0]} />
            <WineBottle position={[0.19, 1.47 + n, 0]} flipped />
            <WineBottle position={[0.37, 1.42 + n, 0]} />
            <WineBottle position={[-0.31, 1.41 + n, 0]} flipped />
            <WineBottle position={[-0.19, 1.42 + n, 0]} />
            <WineBottle position={[0.03, 1.4 + n, 0]} flipped />
            <WineBottle position={[0.09, 1.44 + n, 0]} />
            <WineBottle position={[-0.09, 1.41 + n, 0]} flipped />
            <WineBottle position={[-0.04, 1.46 + n, 0]} />
            <WineBottle position={[-0.09, 1.51 + n, 0]} flipped />
            <WineBottle position={[0.01, 1.51 + n, 0]} />
          </>
        ))}

        {/* Diagonal dividers and bottles */}
        {Array.from({ length: COLS }, (_, ci) =>
          Array.from({ length: ROWS }, (_, ri) => {
            const flip = ri % 2 === 0 ? 0 : 1
            const isForwardSlash = (ci + flip) % 2 === 0
            const rotZ = isForwardSlash ? angle : -angle
            const cx = cellCX(ci)
            const cy = cellCY(ri)
            return (
              <group key={`cell-${ci}-${ri}`} position={[cx, cy, 0]}>
                <DiagBoard
                  length={diagLen}
                  rotZ={rotZ}
                  depth={DEPTH * 0.99}
                  plank={PLANK / 2}
                />
              </group>
            )
          }),
        )}
      </group>
    </RigidBody>
  )
}

// Dark green wine bottle lying on its side (along Z axis), red foil cap
function seededRand(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123
  return x - Math.floor(x)
}

function WineBottle({
  position,
  flipped = false,
}: {
  position: [number, number, number]
  flipped?: boolean
}) {
  const R = 0.036 // body radius
  const bodyLen = 0.19
  const shoulderLen = 0.04
  const neckR = 0.013
  const neckLen = 0.055
  const capLen = 0.012
  const green = '#1d2d1d'
  const red = '#8b1a1a'

  const seed = position[0] * 100 + position[1] * 1000 + position[2] * 10
  const jitterX = (seededRand(seed) - 0.5) * 0.012
  const jitterY = (seededRand(seed + 1) - 0.5) * 0.012
  const jitterZ = (seededRand(seed + 2) - 0.5) * 0.03
  const jitterRoll = (seededRand(seed + 3) - 0.5) * 0.15

  // Center the bottle geometry so flipping doesn't shift its position
  const totalLen = bodyLen + shoulderLen + neckLen + capLen
  const offset = totalLen / 2 - bodyLen / 2

  return (
    <group
      position={[
        position[0] + jitterX,
        position[1] + jitterY,
        position[2] + jitterZ,
      ]}
      rotation={[Math.PI / 2, 0, (flipped ? Math.PI : 0) + jitterRoll]}>
      {/* Body */}
      <mesh position={[0, -offset, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[R, R, bodyLen, 10]} />
        <meshStandardMaterial color={green} roughness={0.1} metalness={0.1} />
      </mesh>
      {/* Shoulder (taper from body to neck) */}
      <mesh
        position={[0, bodyLen / 2 + shoulderLen / 2 - offset, 0]}
        castShadow>
        <cylinderGeometry args={[neckR, R, shoulderLen, 10]} />
        <meshStandardMaterial color={green} roughness={0.1} metalness={0.1} />
      </mesh>
      {/* Neck */}
      <mesh
        position={[0, bodyLen / 2 + shoulderLen + neckLen / 2 - offset, 0]}
        castShadow>
        <cylinderGeometry args={[neckR, neckR, neckLen, 10]} />
        <meshStandardMaterial color={red} roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Foil cap */}
      <mesh
        position={[
          0,
          bodyLen / 2 + shoulderLen + neckLen + capLen / 2 - offset,
          0,
        ]}
        castShadow>
        <cylinderGeometry args={[neckR + 0.001, neckR + 0.001, capLen, 10]} />
        <meshStandardMaterial color={red} roughness={0.5} metalness={0.3} />
      </mesh>
    </group>
  )
}

// Renders a plank as separate planes per visible face so each face gets correct UV tiling
function FrameBoard({
  position,
  args,
}: {
  position: [number, number, number]
  args: [number, number, number]
}) {
  const [w, h, d] = args
  // front/back face: w × h
  const frontTex = useWoodTexture(w * 3, h * 3)
  // top/bottom face: w × d
  const topTex = useWoodTexture(w * 3, d * 3)
  // left/right face: d × h
  const sideTex = useWoodTexture(d * 3, h * 3)

  return (
    <group position={position}>
      {/* front */}
      <mesh position={[0, 0, d / 2]} receiveShadow castShadow>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={frontTex.map}
          normalMap={frontTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
      {/* back */}
      <mesh
        position={[0, 0, -d / 2]}
        rotation={[0, Math.PI, 0]}
        receiveShadow
        castShadow>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={frontTex.map}
          normalMap={frontTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
      {/* top */}
      <mesh
        position={[0, h / 2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        castShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial
          map={topTex.map}
          normalMap={topTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
      {/* bottom */}
      <mesh
        position={[0, -h / 2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
        castShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial
          map={topTex.map}
          normalMap={topTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
      {/* left */}
      <mesh
        position={[-w / 2, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
        castShadow>
        <planeGeometry args={[d, h]} />
        <meshStandardMaterial
          map={sideTex.map}
          normalMap={sideTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
      {/* right */}
      <mesh
        position={[w / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
        castShadow>
        <planeGeometry args={[d, h]} />
        <meshStandardMaterial
          map={sideTex.map}
          normalMap={sideTex.normalMap}
          color="#b8a86a"
          roughness={0.85}
        />
      </mesh>
    </group>
  )
}

function DiagBoard({
  length,
  rotZ,
  depth,
  plank,
}: {
  length: number
  rotZ: number
  depth: number
  plank: number
}) {
  // Along the diagonal length, ~3 tiles per metre; thin plank face gets 1 tile
  const tex = useWoodTexture(length * 3, 1)
  return (
    <mesh rotation={[0, 0, rotZ]} receiveShadow castShadow>
      <boxGeometry args={[length, plank, depth]} />
      <meshStandardMaterial
        map={tex.map}
        normalMap={tex.normalMap}
        color="#b8a86a"
        roughness={0.85}
      />
    </mesh>
  )
}
