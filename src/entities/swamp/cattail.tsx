import { Billboard, useTexture } from '@react-three/drei'
import { asset } from '../../constants'

export function Cattail({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  flipX = false,
}: {
  position?: [number, number, number]
  scale?: number
  flipX?: boolean
}) {
  const texture = useTexture(asset('/cattails.webp'))

  return (
    <Billboard
      position={[position[0], position[1] + 0.6, position[2]]}
      follow={true}>
      <mesh scale={[flipX ? -1 : 1, 1, 1]}>
        <planeGeometry args={[0.8 * scale, 0.8 * scale]} />
        <meshBasicMaterial
          map={texture}
          color="#7d947d"
          transparent
          alphaTest={0.05}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  )
}

export default Cattail
