import React, { useMemo } from 'react'
import { CuboidCollider } from '@react-three/rapier'
import { CanvasTexture, RepeatWrapping } from 'three'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { LocomotionConfig } from '../system/locomotion'

export function Elevator() {
  const wallTexture = useWoodPanelTexture()
  const floorTexture = useOrientalRugTexture()

  return (
    <Room
      position={[0, 0, 0]}
      roomSize={2.5}
      wallTexture={wallTexture}
      customFloor={
        <>
          <CuboidCollider args={[2, 0.01, 2]} position={[0, 0, 0]} />

          <mesh receiveShadow position={[0, 0, 0]}>
            <boxGeometry args={[2.5, 0.02, 2.5]} />
            <meshStandardMaterial
              color="#474f5b"
              roughness={0.8}
              metalness={0}
            />
          </mesh>
          <mesh receiveShadow position={[0, 0.012, 0]}>
            <boxGeometry args={[1.6, 0.01, 1.6]} />
            <meshStandardMaterial map={floorTexture} roughness={0.9} />
          </mesh>
        </>
      }>
      <SpawnPoint position={[0, 0.1, 1.2]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.75}
        bobAmplitude={0.0175}
        bobFrequency={1.4}
        cameraHeight={0.18}
      />

      <ambientLight color="#c8a060" intensity={0.15} />
      <pointLight
        color="#ffd080"
        distance={8}
        intensity={1.2}
        position={[0, 1.3, 0]}
      />

      <WallSconce
        position={[-1.21, 0.9, -0.02]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <WallSconce
        position={[1.21, 0.9, -0.03]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      <WoodPaneling />

      <ElevatorCeiling />

      <ElevatorDoor position={[0, 0, -1.19]} />

      <ControlPanel
        position={[0.83, 0.71, -1.21]}
        rotation={[0, 0.03490658503988681, 0]}
      />
    </Room>
  )
}

function WallSconce({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Backplate */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.28, 0.04]} />
        <meshStandardMaterial color="#5c3a18" roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Arm bracket */}
      <mesh position={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[0.04, 0.04, 0.2]} />
        <meshStandardMaterial color="#6b4820" roughness={0.5} />
      </mesh>
      {/* Lamp shade housing */}
      <mesh position={[0, 0.05, 0.22]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.18, 10, 1, true]} />
        <meshStandardMaterial color="#e8d090" roughness={0.7} side={2} />
      </mesh>
      {/* Flame-style bulb */}
      <mesh position={[0, 0.1, 0.22]} castShadow>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial
          color="#fff8e0"
          emissive="#ffcc44"
          emissiveIntensity={2}
        />
      </mesh>
      <pointLight
        color="#ffcc44"
        distance={3}
        intensity={0.6}
        position={[0, 0.1, 0.22]}
      />
    </group>
  )
}

function ElevatorDoor({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Door surround frame - top */}
      <mesh position={[0, 0.93, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.06, 0.05]} />
        <meshStandardMaterial
          color="#7a5020"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
      {/* Door surround - left */}
      <mesh position={[-0.51, 0.45, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 1.0, 0.05]} />
        <meshStandardMaterial
          color="#7a5020"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
      {/* Door surround - right */}
      <mesh position={[0.51, 0.45, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 1.0, 0.05]} />
        <meshStandardMaterial
          color="#7a5020"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>

      {/* Left door panel */}
      <DoorPanel position={[-0.24, 0.45, 0.015]} />
      {/* Right door panel */}
      <DoorPanel position={[0.24, 0.45, 0.015]} />

      {/* Floor indicator above door */}
      <mesh position={[0, 1.06, 0.02]}>
        <boxGeometry args={[0.22, 0.1, 0.015]} />
        <meshStandardMaterial color="#1a1008" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.06, 0.03]}>
        <boxGeometry args={[0.16, 0.06, 0.005]} />
        <meshStandardMaterial
          color="#ff8800"
          emissive="#ff6600"
          emissiveIntensity={1.5}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

function DoorPanel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main door face */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.49, 0.9, 0.05]} />
        <meshStandardMaterial color="#8b5e28" roughness={0.55} />
      </mesh>
      {/* Upper recessed panel */}
      <mesh position={[0, 0.2, 0.025]}>
        <boxGeometry args={[0.37, 0.36, 0.012]} />
        <meshStandardMaterial color="#7a5020" roughness={0.6} />
      </mesh>
      {/* Lower recessed panel */}
      <mesh position={[0, -0.22, 0.025]}>
        <boxGeometry args={[0.37, 0.36, 0.012]} />
        <meshStandardMaterial color="#7a5020" roughness={0.6} />
      </mesh>
    </group>
  )
}

function WoodPaneling() {
  // Tall wood paneling on all 4 walls with raised molding details
  const walls = [
    {
      position: [0, 0.75, 1.22] as [number, number, number],
      rotation: [0, Math.PI, 0] as [number, number, number],
      width: 2.5,
    },
    {
      position: [0, 0.75, -1.22] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      width: 2.5,
    },
    {
      position: [-1.22, 0.75, 0] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
      width: 2.5,
    },
    {
      position: [1.22, 0.75, 0] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number],
      width: 2.5,
    },
  ]

  return (
    <>
      {walls.map((w, i) => (
        <group key={i} position={w.position} rotation={w.rotation}>
          {/* Dado rail (chair rail) */}
          <mesh position={[0, -0.38, 0.02]} receiveShadow>
            <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color="#9a6828"
              roughness={0.4}
              metalness={0.05}
            />
          </mesh>
          {/* Baseboard */}
          <mesh position={[0, -0.73, 0.02]} receiveShadow>
            <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color="#9a6828"
              roughness={0.4}
              metalness={0.05}
            />
          </mesh>
          {/* Upper cornice molding */}
          <mesh position={[0, 0.73, 0.02]} receiveShadow>
            <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color="#9a6828"
              roughness={0.4}
              metalness={0.05}
            />
          </mesh>
          {/* Panel divider vertical rails */}
          {[-1.2, -0.4, 0.4, 1.2].map((x, j) => (
            <mesh key={j} position={[x, 0, 0.015]} receiveShadow>
              <boxGeometry args={[0.03, 1.44, 0.025]} />
              <meshStandardMaterial color="#9a6828" roughness={0.4} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

function ElevatorCeiling() {
  return (
    <group position={[0, 1.49, 0]}>
      {/* Ceiling panel */}
      <mesh receiveShadow>
        <boxGeometry args={[2.5, 0.04, 2.5]} />
        <meshStandardMaterial color="#6b4010" roughness={0.6} />
      </mesh>
      {/* Ornate ceiling trim border */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[2.4, 0.02, 2.4]} />
        <meshStandardMaterial color="#8b5818" roughness={0.5} />
      </mesh>
      {/* Inner ceiling panel inset */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[2, 0.015, 2]} />
        <meshStandardMaterial color="#5a3010" roughness={0.55} />
      </mesh>
      {/* Center ceiling light fixture base */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.04, 12]} />
        <meshStandardMaterial color="#9a6820" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Ceiling light dome */}
      <mesh position={[0, 0.01, 0]}>
        <sphereGeometry args={[0.12, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#fff8e0"
          emissive="#ffdd88"
          emissiveIntensity={0.8}
          transparent
          opacity={0.85}
          roughness={0.1}
        />
      </mesh>
    </group>
  )
}

function ControlPanel({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Panel body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.22, 0.55, 0.04]} />
        <meshStandardMaterial color="#2a1a08" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Gold border frame */}
      <mesh position={[0, 0, 0.021]}>
        <boxGeometry args={[0.24, 0.57, 0.005]} />
        <meshStandardMaterial color="#9a7820" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.023]}>
        <boxGeometry args={[0.2, 0.53, 0.005]} />
        <meshStandardMaterial color="#1a0e04" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Floor buttons */}
      {[0.18, 0.08, -0.02, -0.12].map((y, i) => (
        <group key={i} position={[0, y, 0.025]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.015, 10]} />
            <meshStandardMaterial
              color={i === 1 ? '#ffcc00' : '#c0a030'}
              emissive={i === 1 ? '#ffaa00' : '#000000'}
              emissiveIntensity={i === 1 ? 1 : 0}
              roughness={0.3}
              metalness={0.5}
            />
          </mesh>
        </group>
      ))}
      {/* Emergency stop button - red */}
      <mesh position={[0, -0.22, 0.025]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.015, 10]} />
        <meshStandardMaterial
          color="#cc2200"
          emissive="#880000"
          emissiveIntensity={0.3}
          roughness={0.3}
          metalness={0.3}
        />
      </mesh>
    </group>
  )
}

function useWoodPanelTexture() {
  return useMemo(() => {
    const w = 128
    const h = 256
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!

    // Rich mahogany base
    ctx.fillStyle = '#7a4a18'
    ctx.fillRect(0, 0, w, h)

    // Wood grain lines
    for (let i = 0; i < 60; i++) {
      const x = (Math.sin(i * 2.3) * 0.5 + 0.5) * w
      const wave = Math.sin(i * 0.7) * 4
      ctx.strokeStyle = `rgba(${i % 3 === 0 ? '40,20,5' : '160,100,30'},${0.08 + Math.abs(Math.sin(i * 1.1)) * 0.1})`
      ctx.lineWidth = 0.6 + Math.abs(Math.sin(i)) * 1.2
      ctx.beginPath()
      ctx.moveTo(x + wave, 0)
      ctx.bezierCurveTo(
        x + wave + 3,
        h / 3,
        x + wave - 2,
        (2 * h) / 3,
        x + wave + 1,
        h,
      )
      ctx.stroke()
    }

    // Subtle sheen overlay
    const grad = ctx.createLinearGradient(0, 0, w, 0)
    grad.addColorStop(0, 'rgba(255,200,100,0.05)')
    grad.addColorStop(0.4, 'rgba(255,220,140,0.12)')
    grad.addColorStop(1, 'rgba(255,200,100,0.04)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    const texture = new CanvasTexture(canvas)
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(2, 1)
    return texture
  }, [])
}

function useOrientalRugTexture() {
  return useMemo(() => {
    const w = 128
    const h = 128
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!

    // Deep red base
    ctx.fillStyle = '#6a1a0a'
    ctx.fillRect(0, 0, w, h)

    // Gold border
    ctx.strokeStyle = '#c8901a'
    ctx.lineWidth = 6
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, w - 20, h - 20)

    // Diamond pattern
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const cx = 20 + col * 22
        const cy = 20 + row * 22
        ctx.strokeStyle = '#c8901a'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(cx, cy - 7)
        ctx.lineTo(cx + 7, cy)
        ctx.lineTo(cx, cy + 7)
        ctx.lineTo(cx - 7, cy)
        ctx.closePath()
        ctx.stroke()
        // Center dot
        ctx.fillStyle = '#e8b030'
        ctx.beginPath()
        ctx.arc(cx, cy, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const texture = new CanvasTexture(canvas)
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.set(1, 1)
    return texture
  }, [])
}
