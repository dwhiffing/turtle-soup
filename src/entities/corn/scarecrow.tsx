import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { gameStore } from '../../gameStore'
import { type Group, Vector3 } from 'three'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  RepeatWrapping,
} from 'three'

// ── colours ──────────────────────────────────────────────────────────────────
const POLE_TOP = '#61513d'
const POLE_BOT = '#393128'
const SHIRT_COLOR = '#823b24'

const HAT_COLOR = '#4b3329'
const HAT_DARK = '#321e0c'
const STRAW_COLOR = '#c8922a'
const STRAW_DARK = '#8a5c10'

// ── geometry helpers ─────────────────────────────────────────────────────────

function coloredCylinder(
  topR: number,
  botR: number,
  h: number,
  segs: number,
  top: string,
  bot: string,
) {
  const geo = new CylinderGeometry(topR, botR, h, segs, 2)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const cTop = new Color(top)
  const cBot = new Color(bot)
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / h + 0.5
    const c = cBot.clone().lerp(cTop, t)
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new BufferAttribute(colors, 3))
  return geo
}

// ── straw fingers (like Sticks but fanned out at ends of crossbar) ────────────
function StrawTuft({
  position,
  flip,
}: {
  position: [number, number, number]
  flip?: boolean
}) {
  const geos = useMemo(() => {
    return Array.from({ length: 5 }, (_, _i) => {
      let i = _i + 1
      const angle = (i / 6) * Math.PI * 0.5 - Math.PI * 0.25
      const geo = new CylinderGeometry(0.004, 0.009, 0.18, 4, 1)
      const pos = geo.attributes.position
      const colors = new Float32Array(pos.count * 3)
      const cT = new Color(STRAW_COLOR)
      const cB = new Color(STRAW_DARK)
      for (let j = 0; j < pos.count; j++) {
        const t = pos.getY(j) / 0.18 + 0.5
        const c = cB.clone().lerp(cT, t)
        colors[j * 3] = c.r
        colors[j * 3 + 1] = c.g
        colors[j * 3 + 2] = c.b
      }
      geo.setAttribute('color', new BufferAttribute(colors, 3))
      return { geo, angle }
    })
  }, [])

  return (
    <group position={position} rotation={[0, flip ? Math.PI : 0, 0]}>
      {geos.map(({ geo, angle }, i) => (
        <mesh
          key={i}
          position={[0, Math.sin(angle) * 0.12, Math.cos(angle) * 0.03]}
          rotation={[angle * -1, 0, Math.PI / 2 + angle * -1]}>
          <primitive object={geo} />
          <meshStandardMaterial vertexColors roughness={0.9} metalness={0} />
        </mesh>
      ))}
    </group>
  )
}

const POLE_H = 1.68
const CROSSBAR_W = 1.4
const SHIRT_H = 0.55
const SHIRT_Y = POLE_H * 0.7 // where shirt sits on pole
const HAT_Y = POLE_H * 0.91

export function Scarecrow({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
}) {
  const plaidTex = useMemo(() => {
    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#823b24'
    ctx.fillRect(0, 0, size, size)
    const stripeW = 16
    ctx.globalAlpha = 0.35
    ctx.fillStyle = '#3a1208'
    for (let i = 0; i < size; i += stripeW * 2) {
      ctx.fillRect(i, 0, stripeW, size)
      ctx.fillRect(0, i, size, stripeW)
    }
    ctx.globalAlpha = 0.15
    ctx.fillStyle = '#c87040'
    for (let i = stripeW; i < size; i += stripeW * 2) {
      ctx.fillRect(i, 0, stripeW, size)
      ctx.fillRect(0, i, size, stripeW)
    }
    ctx.globalAlpha = 1
    const tex = new CanvasTexture(canvas)
    tex.wrapS = RepeatWrapping
    tex.wrapT = RepeatWrapping
    return tex
  }, [])

  const plaidTexBody = useMemo(() => {
    const tex = plaidTex.clone()
    tex.repeat.set(4, 2)
    tex.needsUpdate = true
    return tex
  }, [plaidTex])

  const plaidTexSleeve = useMemo(() => {
    const tex = plaidTex.clone()
    tex.repeat.set(2, 1)
    tex.needsUpdate = true
    return tex
  }, [plaidTex])

  const vneckGeo = useMemo(() => {
    const geo = new BufferGeometry()
    const verts = new Float32BufferAttribute(
      [-0.14, 0.05, 0, 0.14, 0.05, 0, 0, -0.18, 0],
      3,
    )
    geo.setAttribute('position', verts)
    return geo
  }, [])

  const poleGeo = useMemo(
    () => coloredCylinder(0.01, 0.025, POLE_H, 6, POLE_TOP, POLE_BOT),
    [],
  )
  const poleGeo2 = useMemo(
    () => coloredCylinder(0.01, 0.025, POLE_H, 6, POLE_TOP, POLE_BOT),
    [],
  )
  const crossbarGeo = useMemo(
    () => coloredCylinder(0.015, 0.015, CROSSBAR_W, 5, POLE_TOP, POLE_BOT),
    [],
  )
  const shirtGeo = useMemo(
    () => coloredCylinder(0.22, 0.26, SHIRT_H, 8, SHIRT_COLOR, SHIRT_COLOR),
    [],
  )
  const sleeveGeoL = useMemo(
    () => coloredCylinder(0.1, 0.1, 0.28, 8, SHIRT_COLOR, SHIRT_COLOR),
    [],
  )
  const sleeveGeoR = useMemo(
    () => coloredCylinder(0.1, 0.1, 0.28, 8, SHIRT_COLOR, SHIRT_COLOR),
    [],
  )
  const hatCrownGeo = useMemo(
    () => coloredCylinder(0.13, 0.15, 0.15, 8, HAT_COLOR, HAT_DARK),
    [],
  )
  const hatBrimGeo = useMemo(
    () => coloredCylinder(0.32, 0.34, 0.01, 12, HAT_COLOR, HAT_DARK),
    [],
  )

  const groupRef = useRef<Group>(null!)
  const initialized = useRef(false)
  const { camera } = useThree()

  const wp = useMemo(() => new Vector3(...position), [])
  const camWp = useMemo(() => new Vector3(), [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    camera.getWorldPosition(camWp)

    if (!initialized.current) {
      const spawn = gameStore.getState().spawnPosition
      groupRef.current.rotation.y = Math.atan2(spawn[0] - wp.x, spawn[2] - wp.z)
      initialized.current = true
      return
    }

    const target = Math.atan2(camWp.x - wp.x, camWp.z - wp.z)
    const current = groupRef.current.rotation.y
    const diff = ((target - current + Math.PI * 3) % (Math.PI * 2)) - Math.PI
    groupRef.current.rotation.y += diff * Math.min(1, delta * 0.2)
  })

  return (
    <RigidBody type="fixed" colliders={false} position={position}>
      <group ref={groupRef}>
        {/* collider */}
        <CuboidCollider
          args={[0.1, POLE_H / 2, 0.1]}
          position={[0, POLE_H / 2, 0]}
        />

        {/* main pole (vertical) */}
        <mesh position={[-0.1, POLE_H / 2, 0]} castShadow>
          <primitive object={poleGeo} />
          <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
        </mesh>
        <mesh position={[0.1, POLE_H / 2, 0]} castShadow>
          <primitive object={poleGeo2} />
          <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
        </mesh>

        {/* crossbar (horizontal) */}
        <mesh
          position={[0, SHIRT_Y + SHIRT_H * 0.4, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow>
          <primitive object={crossbarGeo} />
          <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
        </mesh>

        {/* shirt body */}
        <mesh position={[0, SHIRT_Y, 0]} scale={[1, 1, 0.25]} castShadow>
          <primitive object={shirtGeo} />
          <meshStandardMaterial
            map={plaidTexBody}
            roughness={0.85}
            metalness={0}
          />
        </mesh>

        {/* shirt bottom cap */}
        <mesh
          position={[0, SHIRT_Y - SHIRT_H / 2 - 0.0001, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1, 0.25, 1]}>
          <circleGeometry args={[0.26, 8]} />
          <meshStandardMaterial color="#1a0a04" />
        </mesh>

        {/* v-neck triangle */}
        <mesh
          position={[0, SHIRT_Y + SHIRT_H * 0.43, 0.06]}
          rotation={[0, Math.PI, 0]}
          scale={[0.7, 0.7, 0.7]}>
          <primitive object={vneckGeo} />
          <meshStandardMaterial color="#39180d" />
        </mesh>

        {/* sleeves */}
        <mesh
          position={[0.28, SHIRT_Y + SHIRT_H * 0.3, 0]}
          rotation={[0, 0, Math.PI / 2]}
          scale={[1, 1, 0.5]}
          castShadow>
          <primitive object={sleeveGeoR} />
          <meshStandardMaterial
            map={plaidTexSleeve}
            roughness={0.85}
            metalness={0}
          />
        </mesh>
        <mesh
          position={[-0.28, SHIRT_Y + SHIRT_H * 0.3, 0]}
          rotation={[0, 0, Math.PI / 2]}
          scale={[1, 1, 0.5]}
          castShadow>
          <primitive object={sleeveGeoL} />
          <meshStandardMaterial
            map={plaidTexSleeve}
            roughness={0.85}
            metalness={0}
          />
        </mesh>

        {/* hat crown */}
        <mesh
          position={[0, HAT_Y + 0.11, 0]}
          castShadow
          rotation={[0.79, Math.PI, 0]}>
          <primitive object={hatCrownGeo} />
          <meshStandardMaterial vertexColors roughness={0.8} metalness={0} />
        </mesh>

        {/* hat brim */}
        <mesh position={[0, HAT_Y, 0]} castShadow rotation={[0.79, Math.PI, 0]}>
          <primitive object={hatBrimGeo} />
          <meshStandardMaterial vertexColors roughness={0.8} metalness={0} />
        </mesh>

        {/* straw hands */}
        <StrawTuft
          position={[CROSSBAR_W / 2 + 0.08, SHIRT_Y + SHIRT_H * 0.4, 0.05]}
          flip
        />
        <StrawTuft
          position={[-CROSSBAR_W / 2 - 0.08, SHIRT_Y + SHIRT_H * 0.4, -0.05]}
        />
      </group>
    </RigidBody>
  )
}

export default Scarecrow
