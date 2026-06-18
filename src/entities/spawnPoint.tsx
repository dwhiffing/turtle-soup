import { useEffect } from 'react'
import { gameStore } from '../gameStore'

export function SpawnPoint({
  position = [0, 0.1, 0],
}: {
  position?: [number, number, number]
}) {
  useEffect(() => {
    gameStore.getState().setSpawnPosition(position)
  }, [position[0], position[1], position[2]])

  return (
    <group position={position}>
      {/* Arrow head */}
      <mesh position={[0, 0, 0]}>
        <coneGeometry args={[0.05, 0.1, 6]} />
        <meshStandardMaterial color="#00cc44" />
      </mesh>
    </group>
  )
}

export default SpawnPoint
