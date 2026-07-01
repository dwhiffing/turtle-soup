import React, { useMemo } from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'
import Bathtub from '../entities/bathroom/bathtub'
import FoldingChair from '../entities/bathroom/foldingChair'
import { CanvasTexture, RepeatWrapping } from 'three'
import Table from '../entities/bathroom/table'
import { SpawnPoint } from '../entities/spawnPoint'
import Book from '../entities/bathroom/book'
import WineGlass from '../entities/bathroom/wineGlass'
import Candle from '../entities/bathroom/candle'
import RosePetals from '../entities/bathroom/rosePetals'
import { FootstepSound, tileFootstep } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'

export function Bathroom() {
  const floorTexture = useBathroomTileTexture()
  const wallTexture = useWallTileTexture()
  return (
    <Room
      hideCeiling={window.triplex}
      position={[0, 0, 0]}
      floorTexture={floorTexture}
      wallTexture={wallTexture}>
      <FootstepSound sound={tileFootstep} />
      <SpawnPoint position={[-1.16, 0.1, 1.64]} rotation={[0, 2.4, 0]} />
      <Light position={[0, 1.5 - 0.1, 0]} intensity={0.4} color="#ff9922" />
      <ambientLight color="#936a1e" intensity={0.5} />
      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.0175}
        bobFrequency={1.2}
        cameraHeight={0.18}
      />

      <Bathtub
        position={[0.05, 0.01, 0.03]}
        scale={[0.25, 0.25, 0.25]}
        rotation={[0, 0, 0]}
      />
      <FoldingChair position={[0.87, 0.01, -1.01]} rotation={[0, -0.73, 0]} />
      <FoldingChair position={[-0.87, 0.01, -1]} rotation={[0, 0.55, 0]} />
      <FoldingChair position={[1.18, 0.01, -0.38]} rotation={[0, -1.37, 0]} />
      <FoldingChair position={[-1.22, 0.01, -0.07]} rotation={[0, 1.32, 0]} />
      <FoldingChair
        position={[0.69, 0.01, 1.16]}
        rotation={[3.141, -0.69, 3.14]}
      />
      <FoldingChair
        position={[1.1, 0.01, 0.66]}
        rotation={[3.14, -0.94, 3.14]}
      />
      <FoldingChair
        position={[-1, 0.01, 0.81]}
        rotation={[-3.14, 1.13, -3.14]}
      />
      <FoldingChair
        position={[-0.02, 0.01, 1.23]}
        rotation={[3.14, -0.034, 3.14]}
      />
      <FoldingChair position={[0.27, 0.01, -1.35]} rotation={[0, -0.34, 0]} />

      <Table position={[-0.26, 0, 0.08]} rotation={[0, 0.26, 0]} />
      <Book position={[-0.27, 0.26, 0.08]} rotation={[0, -0.71, 0]} />
      <WineGlass position={[-0.19, 0.24, 0.13]} />

      <Candle position={[-0.32, 0.01, -0.31]} />
      <Candle position={[0.69, 0.01, -0.18]} rotation={[0, -1.87, 0]} />
      <RosePetals
        position={[0.03, 0.28, 0.03]}
        seed={10}
        scale={[0.44, 1, 0.67]}
      />
      <RosePetals position={[0.48, 0.01, -0.52]} seed={1} />
      <RosePetals
        position={[-0.18, 0.01, -0.77]}
        seed={2}
        scale={[1.15, 1, 1.03]}
        rotation={[0, -0.87, 0]}
      />
      <RosePetals
        position={[-0.75, 0.01, -0.09]}
        seed={3}
        scale={[1.15, 1, 1.03]}
      />
      <RosePetals
        position={[-0.41, 0.01, 0.62]}
        seed={4}
        scale={[1.15, 1, 1.03]}
      />
      <RosePetals
        position={[0.34, 0.01, 0.81]}
        seed={5}
        scale={[1.15, 1, 1.03]}
        rotation={[0, 0.069, 0]}
      />
      <RosePetals
        position={[0.81, 0.01, 0.22]}
        seed={6}
        scale={[1.15, 1, 1.03]}
      />
    </Room>
  )
}

function useWallTileTexture() {
  return useMemo(() => {
    // Subway tile: 2:1 ratio — 64x32 canvas
    const tw = 64
    const th = 64
    const canvas = document.createElement('canvas')
    canvas.width = tw
    canvas.height = th
    const ctx = canvas.getContext('2d')!
    const color = '#847e6e'

    // Grout
    ctx.fillStyle = '#4a4a46'
    ctx.fillRect(0, 0, tw, th)

    // Tile face
    const inset = 0.5
    const gradient = ctx.createLinearGradient(
      inset,
      inset,
      tw - inset,
      th - inset,
    )
    gradient.addColorStop(0, color)
    gradient.addColorStop(0.5, shiftColor(color, 10))
    gradient.addColorStop(1, shiftColor(color, -3))
    ctx.fillStyle = gradient
    ctx.fillRect(inset, inset, tw - inset * 2, th - inset * 2)

    // Bevel highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)'
    ctx.fillRect(inset, inset, tw - inset * 2, 2)
    ctx.fillRect(inset, inset, 2, th - inset * 2)

    // Bevel shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
    ctx.fillRect(inset, th - inset - 2, tw - inset * 2, 2)
    ctx.fillRect(tw - inset - 2, inset, 2, th - inset * 2)

    const texture = new CanvasTexture(canvas)
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(8, 5)
    return texture
  }, [])
}

function useBathroomTileTexture({
  tileSize = 32,
  tilesPerUnit = 4,
  groutColor = '#383831',
  tileColor = '#877f70',
  groutWidth = 1,
}: {
  tileSize?: number
  tilesPerUnit?: number
  groutColor?: string
  tileColor?: string
  groutWidth?: number
} = {}) {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = tileSize
    canvas.height = tileSize
    const ctx = canvas.getContext('2d')!

    // Grout background
    ctx.fillStyle = groutColor
    ctx.fillRect(0, 0, tileSize, tileSize)

    // Tile face with slight color variation
    const inset = groutWidth
    const gradient = ctx.createLinearGradient(
      inset,
      inset,
      tileSize - inset,
      tileSize - inset,
    )
    gradient.addColorStop(0, tileColor)
    gradient.addColorStop(0.5, shiftColor(tileColor, 8))
    gradient.addColorStop(1, shiftColor(tileColor, -6))
    ctx.fillStyle = gradient
    ctx.fillRect(inset, inset, tileSize - inset * 2, tileSize - inset * 2)

    // Subtle bevel highlight (top-left edge)
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.fillRect(inset, inset, tileSize - inset * 2, 3)
    ctx.fillRect(inset, inset, 3, tileSize - inset * 2)

    // Subtle bevel shadow (bottom-right edge)
    ctx.fillStyle = 'rgba(0,0,0,0.08)'
    ctx.fillRect(inset, tileSize - inset - 3, tileSize - inset * 2, 3)
    ctx.fillRect(tileSize - inset - 3, inset, 3, tileSize - inset * 2)

    const texture = new CanvasTexture(canvas)
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(tilesPerUnit * 4, tilesPerUnit * 4)
    return texture
  }, [tileSize, tilesPerUnit, groutColor, tileColor, groutWidth])
}

function shiftColor(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amount))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amount))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amount))
  return `rgb(${r},${g},${b})`
}
