import { CuboidCollider } from '@react-three/rapier'
import { MeshReflectorMaterial } from '@react-three/drei'

export function WaterFloor({ size = 40 }: { size?: number }) {
  const t = 0.02
  return (
    <>
      <CuboidCollider args={[size / 2, t / 2, size / 2]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[size, size]} />
        <MeshReflectorMaterial
          mirror={1}
          mixStrength={6}
          resolution={512}
          distortion={0}
          color="#27455a"
          roughness={1}
          metalness={0.5}
        />
      </mesh>
    </>
  )
}

export default WaterFloor
