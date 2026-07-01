import React from 'react'
import { Room } from '../entities/room'
import CornRow from '../entities/corn/cornStalk'
import { SpawnPoint } from '../entities/spawnPoint'
import GroundFloor from '../entities/corn/groundFloor'
import Scarecrow from '../entities/corn/scarecrow'
import { dirtFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'

export function CornMaze() {
  return (
    <Room
      skybox={asset('/corn-skybox.webp')}
      skyboxDarken={0.6}
      skyboxTint="#ff7020"
      skyboxTintAmount={0.6}
      skyboxYOffset={50}
      hideWalls
      hideCeiling={window.triplex}
      position={[0, 0, 0]}
      customFloor={<GroundFloor />}>
      <FootstepSound sound={dirtFootstep} />
      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.0175}
        bobFrequency={1.4}
        cameraHeight={0.18}
        stepOffset={150}
      />

      <SpawnPoint position={[0.14, 0.1, 0.3]} rotation={[-0.1, 2.34, 0]} />
      <Scarecrow position={[-1.93, 0, 1.54]} />
      <Scarecrow position={[1.3, 0, 2.01]} />
      <Scarecrow position={[1.52, 0, -1.54]} />
      <Scarecrow position={[-2.28, 0, -1.11]} />

      <CornRow position={[0.63, 0, 0.66]} />
      <CornRow position={[-0.38, 0, -0.37]} />
      <CornRow position={[0.15, 0, 1.02]} />
      <CornRow position={[-0.38, 0, 0.16]} />
      <CornRow position={[0.86, 0, 0.27]} />
      <CornRow position={[0.17, 0, -0.71]} />
      <CornRow position={[1.8, 0, -0.9]} />
      <CornRow position={[2.19, 0, -1.51]} />
      <CornRow position={[1.47, 0, -1.56]} />
      <CornRow position={[0.02, 0, -1.84]} />
      <CornRow position={[-0.42, 0, -1.11]} />
      <CornRow position={[0.76, 0, -1.82]} />
      <CornRow position={[0.74, 0, 1.91]} />
      <CornRow position={[0.65, 0, -0.71]} />
      <CornRow position={[1.86, 0, 0.95]} />
      <CornRow position={[2.39, 0, 0.78]} />
      <CornRow position={[2.45, 0, 0.08]} />
      <CornRow position={[2.46, 0, -0.7]} />
      <CornRow position={[-0.48, 0, 1.83]} />
      <CornRow position={[-0.89, 0, 2.44]} />
      <CornRow position={[-0.03, 0, 2.64]} />
      <CornRow position={[0.13, 0, 2.01]} />
      <CornRow position={[-1.04, 0, 1.72]} />
      <CornRow position={[-1.17, 0, 1.26]} />
      <CornRow position={[-1.7, 0, 2.03]} />
      <CornRow position={[-2.08, 0, 1.41]} />
      <CornRow position={[-2.76, 0, 0.47]} />
      <CornRow position={[-2.06, 0, -0.81]} />
      <CornRow position={[-1.64, 0, -0.93]} />
      <CornRow position={[-2.03, 0, -1.62]} />
      <CornRow position={[-2.4, 0, -2.28]} />
      <CornRow position={[-2.81, 0, -2.91]} />
      <CornRow position={[-2.61, 0, -3.67]} />
      <CornRow position={[-0.65, 0, -1.74]} />
      <CornRow position={[-0.88, 0, -2.53]} />
      <CornRow position={[-1.23, 0, -3.16]} />
      <CornRow position={[-0.93, 0, 0.12]} />
      <CornRow position={[-3.29, 0, -0.35]} />
      <CornRow position={[-2.7, 0, 1.14]} />
      <CornRow position={[-2.02, 0, 0.73]} />
      <CornRow position={[-2.08, 0, 0.06]} />
      <CornRow position={[-2.73, 0, -0.68]} />
      <CornRow position={[-2.85, 0, -1.55]} />
      <CornRow position={[1.9, 0, 1.66]} />
      <CornRow position={[1.03, 0, 2.42]} />
      <CornRow position={[1.3, 0, 1.51]} />
      <CornRow position={[-0.3, 0, 0.67]} />
      <CornRow position={[1.91, 0, -0.19]} />
      <ambientLight color="#936a1e" intensity={0.5} />
      <ambientLight intensity={0.6} />
      <pointLight
        distance={20}
        intensity={30}
        position={[0, 0.5, 0]}
        color="#532f15"
      />
    </Room>
  )
}
