import React from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'

export function LevelThree() {
  return (
    <Room hideCeiling={window.triplex} position={[0, 0, 0]}>
      <Light position={[0, 0, 0]} color="#00ffff" />
    </Room>
  )
}
