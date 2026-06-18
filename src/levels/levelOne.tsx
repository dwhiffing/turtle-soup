import React from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'
import Bathtub from '../entities/bathtub'
import FoldingChair from '../entities/foldingChair'

export function LevelOne() {
  return (
    <Room hideCeiling={window.triplex} position={[0, 0, 0]}>
      <Light position={[0.55, 0, -0.54]} />
      <Light position={[-0.49, 0, -0.12]} />

      <Bathtub position={[0.05, 0.01, 0.03]} scale={[0.25, 0.25, 0.25]} />
      <FoldingChair position={[0.35, 0.01, -0.62]} />
    </Room>
  )
}
