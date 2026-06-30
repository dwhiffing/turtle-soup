import { useEffect } from 'react'
import { gameStore } from '../gameStore'
import { DEBUG } from '../constants'

export function SpawnPoint({
  position = [0, 0.1, 0],
  rotation = [0, 0, 0],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  useEffect(() => {
    if (window.triplex) return
    gameStore.getState().setSpawnPosition(position)
    gameStore.getState().setSpawnRotationY(rotation[1])
  }, [position[0], position[1], position[2], rotation[1]])

  return (
    <group position={position}>
      {/* Arrow head */}
      <mesh visible={DEBUG} position={[0, 0, 0]}>
        <coneGeometry args={[0.05, 0.1, 6]} />
        <meshStandardMaterial color="#00cc44" />
      </mesh>
    </group>
  )
}
