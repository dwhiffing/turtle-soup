import { CuboidCollider, RigidBody } from '@react-three/rapier'

const GLASS_COLOR = '#a8d8c8'
const WINE_COLOR = '#6b0f1a'

export function WineGlass({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  fillAmount = 0.7,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  fillAmount?: number // 0–1
}) {
  const s = scale * 0.5
  const bowlR = 0.045 * s
  const bowlH = 0.07 * s
  const bowlY = 0.18 * s
  const stemR = 0.005 * s
  const stemH = 0.1 * s
  const stemY = bowlY - bowlH / 2 - stemH / 2
  const baseR = 0.038 * s
  const baseH = 0.006 * s
  const baseY = 0.02
  const totalH = bowlY + bowlH / 2

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation} dispose={null}>
        <CuboidCollider
          args={[bowlR, totalH / 2, bowlR]}
          position={[0, totalH / 2, 0]}
        />

        {/* Base */}
        <mesh position={[0, baseY, 0]}>
          <cylinderGeometry args={[baseR, baseR * 1.1, baseH, 16]} />
          <meshStandardMaterial
            color={GLASS_COLOR}
            transparent
            opacity={0.5}
            roughness={0.05}
            metalness={0.1}
          />
        </mesh>

        {/* Stem */}
        <mesh position={[0, stemY, 0]}>
          <cylinderGeometry args={[stemR, stemR * 1.4, stemH, 8]} />
          <meshStandardMaterial
            color={GLASS_COLOR}
            transparent
            opacity={0.5}
            roughness={0.05}
            metalness={0.1}
          />
        </mesh>

        {/* Bowl — outer shell approximated with tapered cylinders stacked */}
        {Array.from({ length: 6 }).map((_, i) => {
          const t = i / 5
          // bowl widens then slightly narrows at the rim
          const curve = t < 0.7 ? t : 0.7 + (1 - t) * 0.3
          const r = bowlR * 0.4 + bowlR * 0.6 * curve
          const segH = bowlH / 6
          const y = bowlY - bowlH / 2 + (i + 0.5) * segH
          return (
            <mesh key={i} position={[0, y, 0]}>
              <cylinderGeometry
                args={[r, r * 0.9, segH + 0.001 * s, 16, 1, true]}
              />
              <meshStandardMaterial
                color={GLASS_COLOR}
                transparent
                opacity={0.3}
                roughness={0.05}
                metalness={0.15}
                side={2}
              />
            </mesh>
          )
        })}

        {/* Bowl bottom cap */}
        <mesh position={[0, bowlY - bowlH / 2, 0]}>
          <cylinderGeometry args={[bowlR * 0.4, bowlR * 0.4, 0.001 * s, 16]} />
          <meshStandardMaterial
            color={GLASS_COLOR}
            transparent
            opacity={0.4}
            roughness={0.05}
            metalness={0.1}
          />
        </mesh>

        {/* Wine fill */}
        {fillAmount > 0 &&
          (() => {
            const wineH = bowlH * 0.85 * fillAmount
            const wineY = bowlY - bowlH / 2 + wineH / 2
            const t = fillAmount * 0.85 < 0.7 ? fillAmount * 0.85 : 0.7
            const wineR = bowlR * 0.38 + bowlR * 0.56 * t
            return (
              <mesh position={[0, wineY, 0]}>
                <cylinderGeometry
                  args={[wineR * 0.95, bowlR * 0.38, wineH, 16]}
                />
                <meshStandardMaterial
                  color={WINE_COLOR}
                  roughness={0.1}
                  metalness={0.05}
                  transparent
                  opacity={0.92}
                />
              </mesh>
            )
          })()}
      </group>
    </RigidBody>
  )
}

export default WineGlass
