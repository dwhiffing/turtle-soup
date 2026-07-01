import React from 'react'
import { RepeatWrapping } from 'three'
import { useTexture } from '@react-three/drei'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'
import { BarrelRack } from '../entities/cellar/BarrelRack'
import { WineRack } from '../entities/cellar/WineRack'
import { Support } from '../entities/cellar/Support'
import { FootstepSound, tileFootstep } from '../system/footsteps'

export function Cellar() {
  const brick = useTexture({
    map: asset('/brick.webp'),
    normalMap: asset('/brick-normal.webp'),
  })
  Object.values(brick).forEach((tex: any) => {
    tex.wrapS = tex.wrapT = RepeatWrapping
    tex.repeat.set(1, 1.18)
  })
  const ground = useTexture({
    map: asset('/stone.webp'),
    normalMap: asset('/stone-normal.webp'),
  })
  Object.values(ground).forEach((tex: any) => {
    tex.wrapS = tex.wrapT = RepeatWrapping
    tex.repeat.set(3, 3)
  })

  return (
    <Room
      position={[0, 0, 0]}
      roomHeight={1.7}
      hideWalls={window.triplex}
      wallTexture={brick.map}
      wallMaterialProps={{
        ...brick,
        color: '#e7f7c4',
        roughness: 0.9,
        metalness: 0.9,
      }}
      floorTexture={ground.map}
      floorMaterialProps={{ ...ground, color: '#abb4ef' }}>
      <FootstepSound sound={tileFootstep} />
      <SpawnPoint position={[-0.66, 0.1, 0.9]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.012}
        bobFrequency={1}
        cameraHeight={0.3}
        stepOffset={200}
      />
      {/* Warm dim cellar lighting */}
      <ambientLight color="#644824" intensity={1} position={[0.53, 0, 0.33]} />
      <pointLight
        color="#c87b2a"
        distance={20}
        intensity={3.5}
        position={[-0.48, 1.2, -0.09]}
      />
      <pointLight
        color="#c87b2a"
        distance={20}
        intensity={3.5}
        position={[0.5, 1.2, -0.07]}
      />
      {/* Right barrel rack */}
      <BarrelRack
        position={[0.39, 0, 1.79]}
        rotation={[3.14, -1.2246467991473532e-16, 3.14]}
      />
      <BarrelRack
        position={[-0.51, 0, 1.79]}
        rotation={[3.14, -1.2246467991473532e-16, 3.14]}
      />
      <BarrelRack
        position={[1.3, 0, 1.79]}
        rotation={[3.14, -1.2246467991473532e-16, 3.14]}
      />
      <BarrelRack
        position={[-1.42, 0, 1.79]}
        rotation={[3.14, -1.2246467991473532e-16, 3.14]}
      />
      <BarrelRack position={[1.3, 0, -1.8]} />
      <BarrelRack position={[0.41, 0, -1.8]} />
      <BarrelRack position={[-0.5, 0, -1.8]} />
      <BarrelRack position={[-1.39, 0, -1.8]} />
      <WineRack position={[0.05, 0, 0.35]} rotation={[3.14, -1.55, 3.14]} />
      <WineRack position={[1.02, 0, 0.35]} rotation={[3.14, -1.55, 3.14]} />
      <WineRack position={[-1.07, 0, 0.34]} rotation={[3.14, -1.55, 3.14]} />
      <WineRack position={[0.06, 0, -0.53]} rotation={[3.14, -1.55, 3.14]} />
      <WineRack position={[-1.05, 0, -0.53]} rotation={[3.14, -1.55, 3.14]} />
      <WineRack position={[1.02, 0, -0.53]} rotation={[3.14, -1.55, 3.14]} />
      <SupportWall position={[-1.97, 0, 0]} />
      <SupportWall position={[1.83, 0, 0]} />
      <SupportWall position={[-0.06, 0, 1.88]} rotation={[0, -1.57075, 0]} />
      <SupportWall position={[-0.06, 0, -1.93]} rotation={[0, -1.57075, 0]} />
    </Room>
  )
}

const SupportWall = ({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
}) => (
  <group position={position} rotation={rotation}>
    <Support position={[0, 0.84, 1.9]} />
    <Support position={[0, 0.84, -1.92]} />
    <Support position={[0, 0.84, -0.04]} />
    <Support position={[0.01, 0.05, -0.97]} rotation={[-1.57, 0, 0]} />
    <Support position={[0.01, 1.66, 1]} rotation={[-1.57, 0, 0]} />
    <Support position={[0.01, 1.66, -1.06]} rotation={[-1.57, 0, 0]} />
    <Support position={[0.01, 0.04, 1]} rotation={[-1.57, 0, 0]} />
    <Support
      position={[0.02, 0.9, 0.92]}
      rotation={[2.26, 0, 0]}
      scale={[1, 1.31, 1]}
    />
    <Support
      position={[0.02, 0.89, -1]}
      rotation={[0.87, 0, 0]}
      scale={[1, 1.27, 1]}
    />
  </group>
)
