import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { type PointLight } from 'three'

const BRASS_COLOR = '#b5922a'
const BRASS_DARK = '#7a5f10'
const WAX_COLOR = '#f0e6c8'
const FLAME_COLOR = '#ff5d12'

// Inverted pyramid: outer candles tallest, center shortest
const CANDLE_HEIGHT_RATIOS = [0.5, 0.75, 1.0, 0.75, 0.5]
// X offsets — tighter spacing
const CANDLE_X_OFFSETS = [-0.14, -0.07, 0, 0.07, 0.14]

function SingleFlame({
  position,
  flameSize,
}: {
  position: [number, number, number]
  flameSize: number
}) {
  return (
    <mesh position={position}>
      <coneGeometry args={[0.012 * flameSize, 0.03 * flameSize, 3]} />
      <meshStandardMaterial
        color={FLAME_COLOR}
        emissive={FLAME_COLOR}
        emissiveIntensity={2}
        roughness={1}
        metalness={0}
        transparent
        opacity={0.9}
      />
    </mesh>
  )
}

export function Candle({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale * 0.5
  const lightRef = useRef<PointLight>(null)

  // Base candelabra stand
  const baseR = 0.12 * s
  const baseH = 0.01 * s
  const stemR = 0.01 * s
  const stemH = 0.7 * s
  const stemY = baseH + stemH / 2

  // Horizontal arm
  const armH = 0.012 * s
  const armW = 0.32 * s
  const armY = baseH + stemH

  // Per-candle dimensions (based on center candle)
  const cupR = 0.028 * s
  const cupH = 0.018 * s
  const candleR = 0.016 * s
  const maxCandleH = 0.1 * s
  const wickH = 0.01 * s

  useFrame(({ clock }) => {
    if (!lightRef.current) return
    const t = clock.getElapsedTime()
    const flicker =
      0.5 +
      Math.sin(t * 1.1) * 0.07 +
      Math.sin(t * 4.3 + 1.2) * 0.05 +
      Math.sin(t * 2.1 + 0.5) * 0.05
    lightRef.current.intensity = 0.8 * flicker
  })

  const candles = CANDLE_HEIGHT_RATIOS.map((ratio, i) => {
    const xOff = CANDLE_X_OFFSETS[i] * s
    const candleH = maxCandleH
    const branchH = 0.12 * s * ratio
    const cupY = armY + branchH + cupH / 2
    const candleY = cupY + cupH / 2 + candleH / 2
    const flameY = candleY + candleH / 2 + wickH + 0.011 * s

    return { xOff, candleH, branchH, cupY, candleY, flameY }
  })

  // Total height for collider: tallest candle flame
  const maxFlameY = candles[0].flameY + 0.015 * s

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider
          args={[armW / 2, maxFlameY / 2, baseR / 2]}
          position={[0, maxFlameY / 2, 0]}
        />

        {/* Base plate */}
        <mesh castShadow receiveShadow position={[0, baseH / 2, 0]}>
          <cylinderGeometry args={[baseR, baseR * 1.15, baseH, 16]} />
          <meshStandardMaterial
            color={BRASS_COLOR}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

        {/* Center stem */}
        <mesh castShadow receiveShadow position={[0, stemY, 0]}>
          <cylinderGeometry args={[stemR, stemR * 1.4, stemH, 10]} />
          <meshStandardMaterial
            color={BRASS_DARK}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

        {/* Horizontal arm */}
        <mesh castShadow receiveShadow position={[0, armY + armH / 2, 0]}>
          <boxGeometry args={[armW, armH, armH]} />
          <meshStandardMaterial
            color={BRASS_COLOR}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

        {candles.map(({ xOff, candleH, branchH, cupY, candleY, flameY }, i) => (
          <group key={i} position={[xOff, 0, 0]}>
            {/* Vertical branch from arm up to cup (shorter for outer candles) */}
            {branchH > 0.001 && (
              <mesh
                castShadow
                receiveShadow
                position={[0, armY + branchH / 2, 0]}>
                <cylinderGeometry
                  args={[stemR * 0.8, stemR * 0.8, branchH, 8]}
                />
                <meshStandardMaterial
                  color={BRASS_DARK}
                  roughness={0.4}
                  metalness={0.8}
                />
              </mesh>
            )}

            {/* Wax cup / bobeche */}
            <mesh castShadow receiveShadow position={[0, cupY, 0]}>
              <cylinderGeometry args={[cupR, cupR * 0.7, cupH, 16, 1, true]} />
              <meshStandardMaterial
                color={BRASS_COLOR}
                roughness={0.4}
                metalness={0.8}
                side={2}
              />
            </mesh>

            {/* Candle body */}
            <mesh castShadow receiveShadow position={[0, candleY, 0]}>
              <cylinderGeometry args={[candleR, candleR, candleH, 12]} />
              <meshStandardMaterial
                color={WAX_COLOR}
                roughness={0.95}
                metalness={0}
              />
            </mesh>

            {/* Wick */}
            <mesh position={[0, candleY + candleH / 2 + wickH / 2, 0]}>
              <cylinderGeometry args={[0.001 * s, 0.001 * s, wickH, 4]} />
              <meshStandardMaterial color="#222" roughness={1} metalness={0} />
            </mesh>

            {/* Flame */}
            <SingleFlame position={[0, flameY, 0]} flameSize={s} />
          </group>
        ))}

        {/* Single flickering light centered on the candelabra */}
        <pointLight
          ref={lightRef}
          position={[0, candles[2].flameY, 0]}
          color="#ff9922"
          intensity={0.6}
          distance={1.0}
          decay={0.5}
          shadow-bias={-0.02}
          castShadow
        />
      </group>
    </RigidBody>
  )
}

export default Candle
