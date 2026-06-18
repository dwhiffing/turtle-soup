import { useMemo } from 'react'
import { Vector2 } from 'three'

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
  const stemR = 0.0028 * s
  const stemH = 0.1 * s
  const stemY = bowlY - bowlH / 2 - stemH / 2
  const baseR = 0.038 * s
  const baseH = 0.006 * s
  const baseY = 0.02

  return (
    <group position={position} rotation={rotation} dispose={null}>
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

      {/* Bowl — lathe geometry traced along the bowl profile */}
      <mesh position={[0, bowlY - bowlH / 2, 0]}>
        <latheGeometry
          args={[
            useMemo(
              () =>
                Array.from({ length: 12 }, (_, i) => {
                  const t = i / 11
                  const r =
                    bowlR *
                    (0.3 + 0.8 * Math.pow(t, 0.6) - 0.1 * Math.pow(t, 3))
                  return new Vector2(r, t * bowlH)
                }),
              [bowlR, bowlH],
            ),
            24,
          ]}
        />
        <meshStandardMaterial
          color={GLASS_COLOR}
          transparent
          opacity={0.35}
          roughness={0.05}
          metalness={0.15}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Wine fill — lathe matching bowl inner profile up to fill level */}
      {fillAmount > 0 &&
        (() => {
          const maxT = fillAmount * 0.9
          const topR =
            bowlR *
            (0.22 +
              0.65 * Math.pow(maxT / 0.9, 0.6) -
              0.1 * Math.pow(maxT / 0.9, 3))
          const topY = bowlY - bowlH / 2 + maxT * bowlH
          return (
            <>
              <mesh position={[0, bowlY - bowlH / 2, 0]}>
                <latheGeometry
                  args={[
                    useMemo(() => {
                      const segments = 12
                      return Array.from({ length: segments }, (_, i) => {
                        const t = (i / (segments - 1)) * maxT
                        const r =
                          bowlR *
                          (0.22 +
                            0.65 * Math.pow(t / 0.9, 0.6) -
                            0.1 * Math.pow(t / 0.9, 3))
                        return new Vector2(r, t * bowlH)
                      })
                    }, [bowlR, bowlH, fillAmount]),
                    24,
                  ]}
                />
                <meshStandardMaterial
                  color={WINE_COLOR}
                  roughness={0.1}
                  metalness={0.05}
                  transparent
                  opacity={0.92}
                />
              </mesh>
              {/* Wine surface cap */}
              <mesh position={[0, topY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[topR, 24]} />
                <meshStandardMaterial
                  color={WINE_COLOR}
                  roughness={0.05}
                  metalness={0.1}
                  transparent
                  opacity={0.95}
                />
              </mesh>
            </>
          )
        })()}
    </group>
  )
}

export default WineGlass
