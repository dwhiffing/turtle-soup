import { useGLTF, useTexture } from '@react-three/drei'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import React, { useEffect, useMemo, useRef } from 'react'
import { Path, RepeatWrapping, Shape } from 'three'

import { useWoodTexture } from '../entities/cellar/woodTexture'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { carpetFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import NightSkybox from '../entities/bedroom/nightSkybox'
import FoldingChair from '../entities/bathroom/foldingChair'

// ── Main level ───────────────────────────────────────────────────────────────
export function Library() {
  const wood = useTexture({
    map: '/brick.webp',
  })
  Object.values(wood).forEach((tex: any) => {
    tex.wrapS = tex.wrapT = RepeatWrapping
    tex.repeat.set(2, 1.5)
  })

  return (
    <Room position={[0, 0, 0]} roomSize={3.5} hideEastWall>
      <NightSkybox />

      {/* <FootstepSound sound={carpetFootstep} /> */}
      {/* <RainAmbience /> */}
      <SpawnPoint position={[-0.52, 0.1, 0.78]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.7}
        bobAmplitude={0.015}
        bobFrequency={1.3}
        cameraHeight={0.22}
      />

      {/* <ambientLight color="#3a2010" intensity={8} /> */}

      {/* Bookshelves along walls */}
      <Bookshelf position={[-1.55, 0, -0.95]} rotation={[0, Math.PI / 2, 0]} />
      <Bookshelf position={[-1.54, 0, 0.89]} rotation={[0, Math.PI / 2, 0]} />
      <Bookshelf position={[-1.55, 0, -0.01]} rotation={[0, Math.PI / 2, 0]} />
      <Bookshelf position={[0.42, 0, -0.02]} rotation={[0, 0, 0]} />
      <Bookshelf position={[-1, 0, 1.53]} rotation={[0, 0, 0]} />
      <Bookshelf position={[0.57, 0, 1.53]} rotation={[0, 0, 0]} />
      <Bookshelf position={[-0.3, 0, -1.54]} rotation={[0, 0, 0]} />
      <Bookshelf position={[1.2, 0, -0.02]} rotation={[0, 0, 0]} width={0.6} />
      <Bookshelf
        position={[-1.08, 0, -1.54]}
        rotation={[0, 0, 0]}
        width={0.6}
      />
      <Bookshelf position={[0.47, 0, -1.54]} rotation={[0, 0, 0]} width={0.6} />
      <Bookshelf
        position={[-0.36, 0, -0.02]}
        rotation={[0, 0, 0]}
        width={0.6}
      />
      <Bookshelf position={[-0.21, 0, 1.54]} rotation={[0, 0, 0]} width={0.6} />
      <Bookshelf position={[1.34, 0, 1.54]} rotation={[0, 0, 0]} width={0.6} />

      <Armchair position={[0.92, 0.26, 1.1]} rotation={[3.14, 1.14, -3.14]} />

      <FloorLamp position={[0.91, 0, 0.84]} />

      <Desk position={[1.31, 0, -0.99]} rotation={[0, -1.57, 0]} />
      <FoldingChair
        position={[1.02, 0.04, -1.07]}
        rotation={[0, 1.29, 0]}
        scale={1.3}
      />
      <DeskLamp position={[1.04, 0, -1.01]} rotation={[0, 0.3, 0]} />
      <OpenBook position={[1.28, 0.01, -0.91]} rotation={[0, 1.35, 0]} />

      {/* East wall with window cutouts */}
      <EastWallWithWindows />

      {/* Dark wainscoting / baseboards */}
      {[
        {
          pos: [0, 0.04, 1.7] as [number, number, number],
          args: [3.45, 0.08, 0.02] as [number, number, number],
        },
        {
          pos: [0, 0.04, -1.7] as [number, number, number],
          args: [3.45, 0.08, 0.02] as [number, number, number],
        },
        {
          pos: [1.72, 0.04, 0] as [number, number, number],
          args: [0.02, 0.08, 3.45] as [number, number, number],
        },
        {
          pos: [-1.7, 0.04, 0] as [number, number, number],
          args: [0.02, 0.08, 3.45] as [number, number, number],
        },
      ].map(({ pos, args }, i) => (
        <mesh key={i} position={pos} receiveShadow>
          <boxGeometry args={args} />
          <meshStandardMaterial
            color="#3d2c24"
            roughness={0.4}
            metalness={0.05}
          />
        </mesh>
      ))}
    </Room>
  )
}
// ── Bookshelf (cellar-style frame with books) ──────────────────────────────
function ShelfBoard({
  position,
  args,
}: {
  position: [number, number, number]
  args: [number, number, number]
}) {
  const [w, h, d] = args
  const frontTex = useWoodTexture(w * 3, h * 3)
  const topTex = useWoodTexture(w * 3, d * 3)
  const sideTex = useWoodTexture(d * 3, h * 3)

  return (
    <group position={position}>
      {/* front */}
      <mesh position={[0, 0, d / 2]} receiveShadow castShadow>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={frontTex.map}
          normalMap={frontTex.normalMap}
          color="#8a6a3a"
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
          color="#8a6a3a"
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
          color="#8a6a3a"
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
          color="#8a6a3a"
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
          color="#8a6a3a"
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
          color="#8a6a3a"
          roughness={0.85}
        />
      </mesh>
    </group>
  )
}

function Bookshelf({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  width = 0.8,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  width?: number
}) {
  const PLANK = 0.025
  const h = 1.25
  const d = 0.22
  const shelfCount = 6

  const shelfY = Array.from(
    { length: shelfCount },
    (_, i) => PLANK / 2 + i * ((h - PLANK) / (shelfCount - 1)),
  )

  const bookColors = [
    '#8b1a1a',
    '#1a3a8b',
    '#1a6b2a',
    '#7a6a10',
    '#6b1a6b',
    '#2a5a6b',
    '#8b4a1a',
    '#1a4a3a',
    '#5a1a1a',
    '#3a3a8b',
  ]

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider
          args={[width / 2, h / 2, d / 2]}
          position={[0, h / 2, 0]}
        />

        {/* Vertical side panels */}
        {[-width / 2, width / 2].map((x, i) => (
          <ShelfBoard
            key={`v-${i}`}
            position={[x, h / 2, 0]}
            args={[PLANK, h, d]}
          />
        ))}

        {/* Horizontal shelves */}
        {shelfY.map((y, i) => (
          <ShelfBoard
            key={`h-${i}`}
            position={[0, y, 0]}
            args={[width, PLANK, d]}
          />
        ))}

        {/* Books on each shelf */}
        {shelfY.slice(0, shelfCount - 1).map((y, si) => {
          const gap = 0.004
          const books: {
            w: number
            bh: number
            bx: number
            col: string
            tilt: number
          }[] = []
          let cx = -width / 2 + 0.02
          for (let bi = 0; cx < width / 2 - 0.02; bi++) {
            const isThick = Math.sin(bi * 3.7 + si * 2.3) > 0.8
            const bookW = isThick
              ? 0.045 + Math.sin(si * 5.7) * 0.01 + 0.01
              : 0.025 + Math.sin(si * 5.7 + bi * 1.3) * 0.005
            if (cx + bookW > width / 2 - 0.02) break
            const bh = 0.14 + Math.sin(bi * 7.3 + si * 3.1) * 0.03
            const col = bookColors[(si * 5 + bi) % bookColors.length]
            const tilt = Math.sin(bi * 2.1) * 0.04
            books.push({ w: bookW, bh, bx: cx + bookW / 2, col, tilt })
            cx += bookW + gap
          }
          const bd = d * 0.72
          const border = 0.006
          return books.map((b, bi) => (
            <group
              key={`${si}-${bi}`}
              position={[
                b.bx,
                y + PLANK / 2 + b.bh / 2,
                -0.01 + Math.sin(bi * 5.3 + si * 7.1) * 0.02,
              ]}
              rotation={[0, 0, b.tilt]}>
              {/* Cover */}
              <mesh castShadow>
                <boxGeometry args={[b.w, b.bh, bd]} />
                <meshStandardMaterial color={b.col} roughness={0.85} />
              </mesh>
              {/* Pages (top face) */}
              <mesh
                position={[0, b.bh / 2 + 0.001, 0]}
                rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[b.w - border * 2, bd - border * 2]} />
                <meshStandardMaterial color="#e8e4dc" roughness={1} />
              </mesh>
            </group>
          ))
        })}
      </group>
    </RigidBody>
  )
}

// ── Armchair ────────────────────────────────────────────────────────────────
function Armchair(props: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  const { nodes, materials } = useGLTF('/chair.glb')
  const _nodes = nodes as any
  return (
    <RigidBody type="fixed" colliders={false}>
      <group {...props} dispose={null}>
        <CuboidCollider args={[0.2, 0.2, 0.2]} position={[0.0, 0, 0.3]} />

        <mesh
          castShadow
          receiveShadow
          geometry={_nodes.chair02.geometry}
          material={materials['Material.001']}
          position={[0, 0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.00325, 0.00325, 0.00325]}
        />
      </group>
    </RigidBody>
  )
}

// ── Floor lamp ──────────────────────────────────────────────────────────────
function FloorLamp({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
}) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        <CuboidCollider args={[0.01, 0.5, 0.01]} position={[0, 0.5, 0]} />
        {/* Pole */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.012, 0.012, 1, 6]} />
          <meshStandardMaterial
            color="#2a1e0e"
            roughness={0.6}
            metalness={0.4}
          />
        </mesh>
        {/* Shade */}
        <mesh position={[0, 1, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.15, 8, 1, true]} />
          <meshStandardMaterial color="#d4a45a" roughness={0.7} side={2} />
        </mesh>
        {/* Base */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.08, 8]} />
          <meshStandardMaterial color="#1e1408" roughness={0.7} />
        </mesh>
        <pointLight
          color="#e8b060"
          intensity={12}
          distance={4}
          position={[0, 1.05, 0]}
        />
      </group>
    </RigidBody>
  )
}

// ── Desk ────────────────────────────────────────────────────────────────────
function Desk({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  const wood = '#4a3018'
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider args={[0.45, 0.18, 0.28]} position={[0, 0.36, 0]} />
        {/* Top */}
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.04, 0.55]} />
          <meshStandardMaterial color={wood} roughness={0.5} metalness={0.05} />
        </mesh>
        {/* Legs */}
        {[
          [-0.4, -0.23],
          [-0.4, 0.23],
          [0.4, -0.23],
          [0.4, 0.23],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.22, z]} castShadow>
            <boxGeometry args={[0.04, 0.44, 0.04]} />
            <meshStandardMaterial color="#2a1a0a" roughness={0.8} />
          </mesh>
        ))}
      </group>
    </RigidBody>
  )
}

// ── Side table ─────────────────────────────────────────────────────────────
function SideTable({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
}) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        <CuboidCollider args={[0.18, 0.17, 0.18]} position={[0, 0.17, 0]} />
        {/* Table top */}
        <mesh position={[0, 0.33, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 10]} />
          <meshStandardMaterial color="#3a2010" roughness={0.6} />
        </mesh>
        {/* Pole */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.66, 6]} />
          <meshStandardMaterial color="#1e1008" roughness={0.8} />
        </mesh>
        {/* Base */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 8]} />
          <meshStandardMaterial color="#1e1408" roughness={0.7} />
        </mesh>
        {/* Cup */}
        <mesh position={[0.02, 0.37, -0.04]} castShadow>
          <cylinderGeometry args={[0.025, 0.02, 0.06, 8]} />
          <meshStandardMaterial
            color="#d4a060"
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

// ── Desk lamp ──────────────────────────────────────────────────────────────
function DeskLamp({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Base */}
      <mesh position={[0.3, 0.47, -0.1]}>
        <cylinderGeometry args={[0.04, 0.05, 0.02, 8]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Pole */}
      <mesh position={[0.3, 0.57, -0.1]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.18, 5]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Shade (open top) */}
      <mesh position={[0.3, 0.66, -0.1]}>
        <cylinderGeometry args={[0.056, 0.07, 0.09, 8, 1, true]} />
        <meshStandardMaterial color="#c8993a" roughness={0.6} side={2} />
      </mesh>
      <pointLight
        color="#f0c870"
        intensity={4}
        distance={1.5}
        position={[0.3, 0.63, -0.1]}
      />
    </group>
  )
}

// ── Open book ──────────────────────────────────────────────────────────────
function OpenBook({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      <group position={[-0.1, 0.46, 0.05]} rotation={[0, 0.1, 0]}>
        {/* Spine */}
        <mesh castShadow>
          <boxGeometry args={[0.01, 0.012, 0.17]} />
          <meshStandardMaterial color="#8b1a1a" roughness={0.8} />
        </mesh>
        {/* Left page */}
        <mesh position={[-0.06, 0.003, 0]} rotation={[0, 0, 0.05]} castShadow>
          <boxGeometry args={[0.11, 0.005, 0.16]} />
          <meshStandardMaterial color="#e8dcc8" roughness={1} />
        </mesh>
        {/* Right page */}
        <mesh position={[0.06, 0.003, 0]} rotation={[0, 0, -0.05]} castShadow>
          <boxGeometry args={[0.11, 0.005, 0.16]} />
          <meshStandardMaterial color="#e8dcc8" roughness={1} />
        </mesh>
        {/* Left cover (underneath) */}
        <mesh position={[-0.06, -0.003, 0]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.115, 0.004, 0.17]} />
          <meshStandardMaterial color="#8b1a1a" roughness={0.8} />
        </mesh>
        {/* Right cover (underneath) */}
        <mesh position={[0.06, -0.003, 0]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[0.115, 0.004, 0.17]} />
          <meshStandardMaterial color="#8b1a1a" roughness={0.8} />
        </mesh>
      </group>
    </group>
  )
}

// ── East wall with window holes ─────────────────────────────────────────────
function EastWallWithWindows() {
  const rh = 1.5
  const rd = 3.5
  const d = rd / 2
  const t = 0.02
  const x = d - t // 1.73

  // Window dimensions and positions (in wall-local YZ space)
  const winW = 0.6
  const winH = 0.8
  const windows = [
    { z: -0.9, y: 0.82 },
    { z: 0.9, y: 0.82 },
  ]

  const shape = useMemo(() => {
    const s = new Shape()
    // Wall spans z: -d to d, y: 0 to rh
    s.moveTo(-d, 0)
    s.lineTo(d, 0)
    s.lineTo(d, rh)
    s.lineTo(-d, rh)
    s.closePath()

    for (const win of windows) {
      const hole = new Path()
      hole.moveTo(win.z - winW / 2, win.y - winH / 2)
      hole.lineTo(win.z + winW / 2, win.y - winH / 2)
      hole.lineTo(win.z + winW / 2, win.y + winH / 2)
      hole.lineTo(win.z - winW / 2, win.y + winH / 2)
      hole.closePath()
      s.holes.push(hole)
    }
    return s
  }, [])

  const frameColor = '#2a1a0a'

  return (
    <group>
      {/* Wall face (inside) */}
      <mesh
        position={[x, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        castShadow
        receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {/* Wall face (outside) */}
      <mesh
        position={[x + t * 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        castShadow
        receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial color="#222" />
      </mesh>

      {/* Window fills: glass, frames, dividers, lights */}
      {windows.map((win, i) => (
        <group key={i} position={[x + t, win.y, win.z]}>
          {/* Glass */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[winW, winH, 0.01]} />
            <meshStandardMaterial
              color="#1a2a3a"
              roughness={0.05}
              metalness={0.1}
              transparent
              opacity={0.75}
            />
          </mesh>
          {/* Window sill (reveal around hole) */}
          {[
            // top
            { p: [-0.008, winH / 2, 0], s: [t * 2 + 0.016, 0.03, winW + 0.03] },
            // bottom
            {
              p: [-0.008, -winH / 2, 0],
              s: [t * 2 + 0.016, 0.03, winW + 0.03],
            },
            // left
            { p: [-0.008, 0, -winW / 2], s: [t * 2 + 0.016, winH, 0.03] },
            // right
            { p: [-0.008, 0, winW / 2], s: [t * 2 + 0.016, winH, 0.03] },
          ].map(({ p, s }, j) => (
            <mesh
              key={j}
              position={p as [number, number, number]}
              castShadow
              receiveShadow>
              <boxGeometry args={s as [number, number, number]} />
              <meshStandardMaterial color={frameColor} roughness={0.8} />
            </mesh>
          ))}
          {/* Cross dividers */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.02, winH, 0.025]} />
            <meshStandardMaterial color={frameColor} roughness={0.8} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[winW, 0.02, 0.025]} />
            <meshStandardMaterial color={frameColor} roughness={0.8} />
          </mesh>
          {/* Glow from outside */}
          <pointLight
            color="#3a5070"
            intensity={2}
            distance={2}
            position={[-0.3, 0, 0]}
          />
        </group>
      ))}
    </group>
  )
}

// ── Ambient rain + occasional thunder ──────────────────────────────────────
function useRainAudio() {
  const actxRef = useRef<AudioContext | null>(null)
  const stopRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const actx = new AudioContext()
    actxRef.current = actx

    // White-noise rain
    const bufLen = actx.sampleRate * 2
    const rainBuf = actx.createBuffer(1, bufLen, actx.sampleRate)
    const data = rainBuf.getChannelData(0)
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1

    const rainSrc = actx.createBufferSource()
    rainSrc.buffer = rainBuf
    rainSrc.loop = true

    // Band-pass to make it sound like rain
    const bp = actx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1200
    bp.Q.value = 0.4

    const lp = actx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 3000

    const rainGain = actx.createGain()
    rainGain.gain.value = 0.08

    rainSrc.connect(bp).connect(lp).connect(rainGain).connect(actx.destination)
    rainSrc.start()

    // Occasional thunder rumbles
    let thunderTimeout: ReturnType<typeof setTimeout>
    function scheduleThunder() {
      const delay = 8000 + Math.random() * 20000
      thunderTimeout = setTimeout(() => {
        playThunder(actx)
        scheduleThunder()
      }, delay)
    }
    scheduleThunder()

    stopRef.current = () => {
      clearTimeout(thunderTimeout)
      rainSrc.stop()
      actx.close()
    }

    return () => {
      stopRef.current?.()
    }
  }, [])
}

function playThunder(actx: AudioContext) {
  const now = actx.currentTime
  const duration = 1.5 + Math.random() * 2.5

  const buf = actx.createBuffer(1, actx.sampleRate * duration, actx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  const src = actx.createBufferSource()
  src.buffer = buf

  const lp = actx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 180

  const gain = actx.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.55 + Math.random() * 0.3, now + 0.05)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  src.connect(lp).connect(gain).connect(actx.destination)
  src.start(now)
}

function RainAmbience() {
  useRainAudio()
  return null
}
