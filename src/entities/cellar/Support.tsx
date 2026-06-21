import { useWoodTexture } from './woodTexture'

export function Support({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number]
}) {
  const tex = useWoodTexture(0.2, 5)
  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      receiveShadow
      castShadow>
      <boxGeometry args={[0.09, 2, 0.09]} />
      <meshStandardMaterial
        map={tex.map}
        color="#a69e67"
        normalMap={tex.normalMap}
        roughness={1}
        metalness={0.1}
      />
    </mesh>
  )
}
