import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { type PointLight } from 'three'

const BRASS_COLOR = '#b5922a'
const BRASS_DARK = '#7a5f10'
const WAX_COLOR = '#f0e6c8'
const FLAME_COLOR = '#ffcc44'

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

  // Stand dimensions
  const baseR = 0.1 * s
  const baseH = 0.008 * s
  const stemR = 0.008 * s
  const stemH = 0.75 * s
  const cupR = 0.03 * s
  const cupH = 0.02 * s
  const stemY = baseH + stemH / 2
  const cupY = baseH + stemH + cupH / 2

  // Candle dimensions
  const candleR = 0.018 * s
  const candleH = 0.09 * s
  const candleY = cupY + cupH / 2 + candleH / 2
  const wickH = 0.012 * s
  const flameY = candleY + candleH / 2 + wickH + 0.008 * s
  const totalH = flameY + 0.015 * s

  useFrame(({ clock }) => {
    if (!lightRef.current) return
    const t = clock.getElapsedTime()
    // Flicker: layered noise via sin at different frequencies
    const flicker =
      0.85 +
      Math.sin(t * 1.7) * 0.07 +
      Math.sin(t * 13.3 + 1.2) * 0.05 +
      Math.sin(t * 2.1 + 0.5) * 0.03
    lightRef.current.intensity = 1.2 * flicker
    lightRef.current.distance = 1.8 * flicker
  })

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider
          args={[baseR, totalH / 2, baseR]}
          position={[0, totalH / 2, 0]}
        />

        {/* Base plate */}
        <mesh castShadow receiveShadow position={[0, baseH / 2, 0]}>
          <cylinderGeometry args={[baseR, baseR * 1.1, baseH, 16]} />
          <meshStandardMaterial
            color={BRASS_COLOR}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

        {/* Stem */}
        <mesh castShadow receiveShadow position={[0, stemY, 0]}>
          <cylinderGeometry args={[stemR, stemR * 1.3, stemH, 10]} />
          <meshStandardMaterial
            color={BRASS_DARK}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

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
        {/* Cup rim */}
        <mesh position={[0, cupY + cupH / 2, 0]}>
          <torusGeometry args={[cupR, stemR * 0.6, 8, 16]} />
          <meshStandardMaterial
            color={BRASS_COLOR}
            roughness={0.4}
            metalness={0.8}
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
        <mesh position={[0, flameY, 0]}>
          <coneGeometry args={[0.008 * s, 0.022 * s, 6]} />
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

        {/* Flickering point light */}
        <pointLight
          ref={lightRef}
          position={[0, flameY, 0]}
          color="#ff9922"
          intensity={1.2}
          distance={1.8}
          decay={2}
          shadow-bias={-0.02}
          castShadow
        />
      </group>
    </RigidBody>
  )
}

export default Candle
