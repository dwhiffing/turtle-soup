import { CuboidCollider } from '@react-three/rapier'
import { useTexture } from '@react-three/drei'
import { RepeatWrapping } from 'three'
import { asset } from '../../constants'

const SIZE = 40

export function GroundFloor() {
  const texture = useTexture(asset('/ground-texture.webp'))
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(100, 100)

  return (
    <>
      <CuboidCollider args={[SIZE / 2, 0.01, SIZE / 2]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[SIZE, SIZE]} />
        <meshStandardMaterial
          map={texture}
          color="#baa"
          roughness={1}
          metalness={0}
        />
      </mesh>
    </>
  )
}

export default GroundFloor
