import { RigidBody, CuboidCollider } from '@react-three/rapier'
import React from 'react'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import { CanvasTexture } from 'three'

export function Nightstand({
  position,
}: {
  position: [number, number, number]
}) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        <CuboidCollider args={[0.2, 0.2, 0.2]} position={[0, 0.2, 0]} />
        {/* Cabinet body */}
        <mesh position={[0, 0.24 - 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.48, 0.3]} />
          <meshStandardMaterial color="#c8a055" roughness={0.65} />
        </mesh>
        {/* Top surface */}
        <mesh position={[0, 0.49 - 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 0.02, 0.32]} />
          <meshStandardMaterial color="#b89040" roughness={1.55} />
        </mesh>
        {/* Drawer knob */}
        <mesh position={[0, 0.28 - 0.14, 0.155]} castShadow>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial
            color="#a08840"
            roughness={0.4}
            metalness={0.3}
          />
        </mesh>

        <AlarmClock position={[-0.05, 0.53 - 0.14, 0.04]} />
      </group>
    </RigidBody>
  )
}

function AlarmClock({ position }: { position: [number, number, number] }) {
  const matRef = useRef<any>(null)
  const texture = useMemo(() => makeClockTexture(true), [])

  useFrame(({ clock }) => {
    const colonOn = Math.floor(clock.getElapsedTime()) % 2 === 0
    const mat = matRef.current
    if (!mat) return
    const prev = mat.map as CanvasTexture
    const next = makeClockTexture(colonOn)
    mat.map = next
    mat.emissiveMap = next
    mat.needsUpdate = true
    prev?.dispose()
  })

  return (
    <group position={position} rotation={[0, 0.2, 0]}>
      {/* Body */}
      <mesh castShadow>
        <boxGeometry args={[0.12, 0.06, 0.04]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>
      {/* LED display face */}
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[0.1, 0.03]} />
        <meshStandardMaterial
          ref={matRef}
          map={texture}
          emissiveMap={texture}
          emissive="#00ff44"
          emissiveIntensity={0.4}
        />
      </mesh>
      <pointLight
        color="#00ff44"
        intensity={0.005}
        distance={0.1}
        position={[0, 0, 0.05]}
      />
    </group>
  )
}
const CLOCK_SEGS: Record<string, boolean[]> = {
  '0': [true, true, true, false, true, true, true],
  '1': [false, false, true, false, false, true, false],
  '2': [true, false, true, true, true, false, true],
  '3': [true, false, true, true, false, true, true],
  '4': [false, true, true, true, false, true, false],
  '5': [true, true, false, true, false, true, true],
  '6': [true, true, false, true, true, true, true],
  '7': [true, false, true, false, false, true, false],
  '8': [true, true, true, true, true, true, true],
  '9': [true, true, true, true, false, true, true],
}
function drawClockDigit(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  digit: string,
  ON: string,
  OFF: string,
  gap = 2,
) {
  const s = CLOCK_SEGS[digit]
  const w = 10,
    h = 16,
    t = 3
  const g = gap
  ctx.fillStyle = s[0] ? ON : OFF
  ctx.fillRect(cx - w / 2 + g, cy - h - t / 2, w - g * 2, t)
  ctx.fillStyle = s[1] ? ON : OFF
  ctx.fillRect(cx - w / 2 - t, cy - h + g, t, h - g * 2)
  ctx.fillStyle = s[2] ? ON : OFF
  ctx.fillRect(cx + w / 2, cy - h + g, t, h - g * 2)
  ctx.fillStyle = s[3] ? ON : OFF
  ctx.fillRect(cx - w / 2 + g, cy - t / 2, w - g * 2, t)
  ctx.fillStyle = s[4] ? ON : OFF
  ctx.fillRect(cx - w / 2 - t, cy + g, t, h - g * 2)
  ctx.fillStyle = s[5] ? ON : OFF
  ctx.fillRect(cx + w / 2, cy + g, t, h - g * 2)
  ctx.fillStyle = s[6] ? ON : OFF
  ctx.fillRect(cx - w / 2 + g, cy + h - t / 2, w - g * 2, t)
}
function makeClockTexture(colonOn: boolean) {
  const ON = '#00ee33',
    OFF = '#08140b'
  const canvas = document.createElement('canvas')
  canvas.width = 160
  canvas.height = 48
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#060606'
  ctx.fillRect(0, 0, 160, 48)
  drawClockDigit(ctx, 40, 24, '4', ON, OFF)
  ctx.fillStyle = colonOn ? ON : OFF
  ctx.fillRect(64, 18, 4, 4)
  ctx.fillRect(64, 28, 4, 4)
  drawClockDigit(ctx, 84, 24, '1', ON, OFF)
  drawClockDigit(ctx, 112, 24, '6', ON, OFF)
  return new CanvasTexture(canvas)
}
