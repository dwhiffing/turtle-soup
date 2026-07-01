import { Billboard, useTexture } from '@react-three/drei'
import { asset } from '../../constants'

export function Bush({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
}: {
  position?: [number, number, number]
  scale?: number
}) {
  const texture = useTexture(asset('/bush-low.webp'))

  return (
    <Billboard
      position={[position[0], position[1] + 0.5, position[2]]}
      follow={true}>
      <mesh>
        <planeGeometry args={[0.9 * scale, 0.9 * scale]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.05}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  )
}

export default Bush
