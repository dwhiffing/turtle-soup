import React from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'
import { Barrel } from '../entities/barrel'

export function LevelOne() {
  return (
    <Room hideCeiling={window.triplex} position={[0, 0, 0]}>
      <Light position={[0.55, 0, -0.54]} />
      <Light position={[0.36, 0, 0.4]} />
      <Light position={[-0.49, 0, -0.12]} />
      <Barrel position={[0.84, 0.01, -0.84]} />
      <Barrel position={[0.82, 0.01, 0.89]} />
      <Barrel position={[-0.81, 0.01, 0.83]} />
      <Barrel position={[-0.8, 0.01, -0.8]} />
    </Room>
  )
}
