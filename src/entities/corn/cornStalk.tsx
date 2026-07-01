import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { useTexture } from '@react-three/drei'
import { asset } from '../../constants'

const W = 0.45
const H = 1.4

function CornStalk({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
  brightness = 0.8,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  brightness?: number
}) {
  const texture = useTexture(asset('/corn.webp'))
  const v = Math.round(brightness * 255)
  const color = `rgb(${v},${v},${v})`

  return (
    <group
      position={[
        position[0],
        position[1] + (H * scale) / 2 - 0.22,
        position[2],
      ]}
      rotation={rotation}>
      <mesh rotation={[0, 0, 0]}>
        <planeGeometry args={[W * scale, H * scale]} />
        <meshBasicMaterial
          map={texture}
          color={color}
          transparent
          alphaTest={0.05}
          depthWrite={false}
          side={2}
        />
      </mesh>
      <mesh rotation={[0, Math.PI / 3, 0]} scale={[-1, 1, 1]}>
        <planeGeometry args={[W * scale, H * scale]} />
        <meshBasicMaterial
          map={texture}
          color={color}
          transparent
          alphaTest={0.05}
          depthWrite={false}
          side={2}
        />
      </mesh>
      <mesh rotation={[0, (Math.PI / 3) * 2, 0]}>
        <planeGeometry args={[W * scale, H * scale]} />
        <meshBasicMaterial
          map={texture}
          color={color}
          transparent
          alphaTest={0.05}
          depthWrite={false}
          side={2}
        />
      </mesh>
    </group>
  )
}

const ROW_OFFSETS: [number, number, number][] = [
  [0.01, 0, 0.02],
  [-0.25, 0, -0.15],
  [0.165, 0, 0.17],
  [-0.155, 0, 0.2],
  [0.225, 0, -0.05],
  [0, 0, -0.235],
]

export function CornRow({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  seed = 0,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  seed?: number
}) {
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider key={`${position}`} args={[0.22, H / 3, 0.22]} />
        {ROW_OFFSETS.map((off, i) => {
          const brightness = 0.25 + ((seed + i * 7) % 10) / 50
          return (
            <CornStalk
              key={i}
              position={off}
              rotation={[0, (seed + i) * 1.3, 0]}
              brightness={brightness}
            />
          )
        })}
      </group>
    </RigidBody>
  )
}

export default CornRow
