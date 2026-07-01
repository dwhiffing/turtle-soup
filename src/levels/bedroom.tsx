import React, { useMemo } from 'react'
import { CuboidCollider } from '@react-three/rapier'
import { CanvasTexture } from 'three'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { NightSkybox } from '../entities/bedroom/nightSkybox'
import { Dresser } from '../entities/bedroom/dresser'
import { Door } from '../entities/bedroom/door'
import { BedroomWindow } from '../entities/bedroom/bedroomWindow'
import { Nightstand } from '../entities/bedroom/nightstand'
import { Bed } from '../entities/bedroom/bed'
import { TableLamp } from '../entities/bedroom/tableLamp'
import { carpetFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'

export function Bedroom() {
  const wallTexture = useBlueWallTexture()

  return (
    <Room
      position={[0, 0, 0]}
      hideCeiling
      wallTexture={wallTexture}
      roomSize={2.5}
      customFloor={
        <>
          <CuboidCollider args={[2, 0.01, 2]} position={[0, 0, 0]} />
          <mesh receiveShadow position={[0, 0, 0]}>
            <boxGeometry args={[4, 0.02, 4]} />
            <meshStandardMaterial color="#e0d0af" roughness={1} metalness={0} />
          </mesh>
        </>
      }>
      <NightSkybox />
      <FootstepSound sound={carpetFootstep} />
      <SpawnPoint position={[-0.82, 0.1, 0.93]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.015}
        bobFrequency={1.3}
        cameraHeight={0.18}
        stepOffset={170}
      />

      {/* Baseboards */}
      {/* North wall */}
      <mesh position={[0, 0.05, 1.22]} receiveShadow>
        <boxGeometry args={[3, 0.1, 0.03]} />
        <meshStandardMaterial color="#e8e2c6" roughness={0.3} />
      </mesh>
      {/* South wall */}
      <mesh position={[0, 0.05, -1.21]} receiveShadow>
        <boxGeometry args={[3, 0.1, 0.03]} />
        <meshStandardMaterial color="#e8e2c6" roughness={0.3} />
      </mesh>
      {/* East wall */}
      <mesh position={[1.19, 0.05, 0]} receiveShadow>
        <boxGeometry args={[0.03, 0.1, 3]} />
        <meshStandardMaterial color="#e8e2c6" roughness={0.3} />
      </mesh>
      {/* West wall */}
      <mesh position={[-1.19, 0.05, 0]} receiveShadow>
        <boxGeometry args={[0.03, 0.1, 3]} />
        <meshStandardMaterial color="#e8e2c6" roughness={0.3} />
      </mesh>

      <ambientLight color="rgb(82, 140, 215)" intensity={0.2} />

      <BedroomWindow
        position={[1.22, 0.7, -0.64]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      <Door position={[-1.18, 0.06, 0.69]} rotation={[0, Math.PI / 2, 0]} />
      <Bed position={[0.27, 0, -0.67]} />
      <TableLamp position={[-0.31, 0.36, -1.04]} />
      <Nightstand position={[-0.37, 0, -0.97]} />
      <Dresser
        position={[0.83, 0, 0.83]}
        rotation={[3.141592653589793, -1.0007274153917782, 3.141592653589793]}
      />
    </Room>
  )
}

function useBlueWallTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#7aadce'
    ctx.fillRect(0, 0, 128, 128)

    const texture = new CanvasTexture(canvas)
    return texture
  }, [])
}
