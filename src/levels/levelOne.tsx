import React, { useMemo } from 'react'
import { Room } from '../entities/room'
import { Light } from '../entities/light'
import Bathtub from '../entities/bathtub'
import FoldingChair from '../entities/foldingChair'
import { CanvasTexture, RepeatWrapping } from 'three'
import Table from '../entities/table'
import SpawnPoint from '../entities/spawnPoint'
import Book from '../entities/book'
import WineGlass from '../entities/wineGlass'
import Candle from '../entities/candle'

export function LevelOne() {
  const floorTexture = useBathroomTileTexture()
  const wallTexture = useWallTileTexture()
  return (
    <Room
      hideCeiling={window.triplex}
      position={[0, 0, 0]}
      floorTexture={floorTexture}
      wallTexture={wallTexture}>
      <SpawnPoint position={[-1.7, 0.1, 1.65]} />
      <Light position={[0.55, 0, -0.54]} intensity={0.5} color="#ff9922" />

      <Bathtub position={[0.05, 0.01, 0.03]} scale={[0.25, 0.25, 0.25]} />
      <FoldingChair
        position={[0.85, 0.01, -0.62]}
        rotation={[0, -1.3788101090755205, 0]}
      />

      <Table
        position={[-0.296, 0, 0.025]}
        rotation={[0, 0.2617993877991494, 0]}
      />
      <Book
        position={[-0.28, 0.26, -0.01]}
        rotation={[0, 0.9424777960769378, 0]}
      />
      <WineGlass position={[-0.22, 0.24, 0.07]} />
      <Candle position={[-0.41, 0.01, -0.34]} />
    </Room>
  )
}

export function useWallTileTexture() {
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

export function useBathroomTileTexture({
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
