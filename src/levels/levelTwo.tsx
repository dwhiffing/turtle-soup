import React from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'

export function LevelTwo() {
  return (
    <Room hideCeiling={window.triplex} position={[0, 0, 0]}>
      <Light position={[0, 0, 0]} color="#ff0000" />
    </Room>
  )
}
