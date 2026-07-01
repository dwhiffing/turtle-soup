import React from 'react'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import WaterFloor from '../entities/waterFloor'
import LilyPads from '../entities/swamp/lilyPads'
import Bush from '../entities/swamp/bush'
import { Cattail } from '../entities/swamp/cattail'
import { StickBundles } from '../entities/swamp/sticks'
import { Trees } from '../entities/swamp/tree'
import { FootstepSound, swampFootstep } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'

export function Swamp() {
  return (
    <Room
      position={[0, 0, 0]}
      skybox={asset('/swamp-skybox.webp')}
      skyboxDarken
      hideWalls
      customFloor={<WaterFloor />}>
      <FootstepSound sound={swampFootstep} />
      <LocomotionConfig
        speed={0.35}
        bobAmplitude={0.03}
        bobFrequency={0.75}
        cameraHeight={-0.15}
        stepOffset={100}
      />

      <SpawnPoint position={[-0.96, 0.1, 1.49]} rotation={[0, 2.4, 0]} />

      <ambientLight color="#1a2533" intensity={20} />
      <pointLight
        color="#479654"
        distance={10}
        intensity={5.5}
        position={[0, 0.75, 0]}
      />

      <Trees position={[0.35, -0.02, 2.17]} rotation={[0, -1.38, 0]} />
      <Trees position={[-0.4, -0.02, 3.69]} rotation={[0, -0.79, 0]} />
      <Trees position={[-4.08, -0.02, 1.29]} rotation={[0, -1.17, 0]} />
      <Trees position={[3.2, -0.02, -1.64]} rotation={[0, 1.45, 0]} />
      <Trees position={[-0.78, -0.02, -2.72]} rotation={[0, -0.12, 0]} />
      <Trees position={[1.8, -0.02, -2.5]} rotation={[0, -0.7, 0]} />
      <Trees position={[-3.56, -0.02, -1.6]} rotation={[0, -1.03, 0]} />
      <Trees position={[3.17, -0.02, 1.52]} rotation={[0, 0.61, 0]} />
      <Trees position={[-1.52, -0.02, 0.4]} rotation={[0, -0.83, 0]} />
      <Trees position={[1.68, -0.02, -0.64]} />
      <Trees position={[-2.3, -0.02, 0.94]} />
      <Trees position={[-3.63, -0.02, 0.02]} />
      <Trees position={[0.59, -0.02, -2.2]} />
      <Trees position={[-2.19, -0.02, -2.27]} />
      <Trees position={[-3.46, -0.02, 2.8]} />
      <Trees position={[3.4, -0.02, -0.29]} />
      <Trees position={[2.62, -0.02, 2.86]} />
      <Trees position={[-1.77, -0.02, 2.54]} />
      <Trees position={[-1.84, -0.02, 3.99]} />
      <Trees position={[1.19, -0.02, 3.86]} />
      <Trees position={[1.47, -0.02, 0.91]} />
      <Trees position={[0.27, -0.02, -0.76]} />
      <Trees position={[-1.37, -0.02, -1.03]} />
      <Bush position={[3.2, 0, 1.0]} />
      <Bush position={[-2.84, 0, -2.08]} />
      <Bush position={[2.4, 0, -2.6]} />
      <Bush position={[-3.55, 0, 0.07]} />
      <Bush position={[1.0, 0, 3.5]} />
      <Bush position={[3.6, 0, -0.28]} />
      <Bush position={[3.54, 0, -1.15]} />
      <Bush position={[-3.5, 0, 1.8]} />
      <Bush position={[-2.56, 0, 3.36]} />
      <Bush position={[2.04, 0, 2.89]} />
      <Bush position={[-2.99, 0, 2.86]} />
      <Bush position={[-0.31, 0, 3.79]} />
      <Bush position={[1.39, 0, -3.3]} />
      <Bush position={[-0.03, 0, -3.56]} />
      <Bush position={[2.77, 0, 1.99]} />
      <Bush position={[-1.51, 0, 3.79]} />
      <Bush position={[-3.8, 0, 0.95]} />
      <Bush position={[-3.66, 0, -1.23]} />
      <Bush position={[-2.33, 0, -2.92]} />
      <Bush position={[-0.83, 0, -3.84]} />
      <Bush position={[0.88, 0, -3.92]} />
      <Bush position={[2.27, 0, -3.46]} />
      <Bush position={[3.14, 0, -2.05]} />
      <LilyPads position={[0.31, 0, -0.06]} seed={1} />
      <LilyPads position={[-0.87, 0, 0.51]} seed={2} />
      <LilyPads position={[1.5, 0, 1.0]} seed={3} />
      <LilyPads position={[-0.4, 0, -1.5]} seed={4} />
      <LilyPads position={[2.8, 0, 0.3]} seed={5} />
      <LilyPads position={[-2.5, 0, -1.0]} seed={6} />
      <LilyPads position={[0.2, 0, 2.5]} seed={7} />
      <LilyPads position={[-1.8, 0, 2.0]} seed={8} />
      <LilyPads position={[3.5, 0, -1.8]} seed={9} />
      <LilyPads position={[-3.2, 0, 1.5]} seed={10} />
      <LilyPads position={[1.0, 0, -3.0]} seed={11} />
      <LilyPads position={[-0.8, 0, 3.8]} seed={12} />
      <StickBundles position={[0.4, 0, -1.0]} seed={1} />
      <StickBundles position={[-1.18, 0, 1.11]} seed={4} />
      <StickBundles position={[1.9, 0, -0.7]} seed={7} />
      <StickBundles position={[-0.71, 0, -0.3]} seed={10} />
      <StickBundles position={[0.9, 0, 1.6]} seed={13} />
      <StickBundles position={[-1.4, 0, -1.7]} seed={16} />
      <StickBundles position={[2.6, 0, 1.3]} seed={19} />
      <StickBundles position={[-2.5, 0, 1.8]} seed={22} />
      <StickBundles position={[0.2, 0, 2.8]} seed={25} />
      <StickBundles position={[0.48, 0, 0.95]} seed={28} />
      <StickBundles position={[3.2, 0, 0.2]} seed={31} />
      <Cattail position={[2.5, -0.3, 1.27]} flipX />
      <Cattail position={[-2.57, -0.32, 1.75]} />
      <Cattail position={[0.18, -0.32, 2.59]} flipX />
      <Cattail position={[0.26, -0.34, -1.03]} />
      <Cattail position={[0.95, -0.32, 1.04]} flipX />
      <Cattail position={[-1.59, -0.3, -1.92]} />
      <Cattail position={[1.6, -0.34, -3.5]} flipX />
    </Room>
  )
}
