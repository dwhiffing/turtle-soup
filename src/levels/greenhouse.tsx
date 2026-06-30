import React, { useMemo } from 'react'
import { CanvasTexture, RepeatWrapping } from 'three'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { LocomotionConfig } from '../system/locomotion'
import { dirtFootstep, FootstepSound } from '../system/footsteps'

export function Greenhouse() {
  const wallTexture = useGlassTexture()
  const sandTexture = useSandTexture()

  return (
    <Room
      position={[0, 0, 0]}
      roomSize={3.2}
      roomHeight={2.2}
      wallTexture={wallTexture}
      wallMaterialProps={{ transparent: true, opacity: 0.35, color: '#a8d8c0' }}
      floorTexture={sandTexture}
      floorMaterialProps={{ color: '#c8b89a' }}
    >
      <FootstepSound sound={dirtFootstep} />
      <SpawnPoint position={[0, 0.07, 0.6]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.65}
        bobAmplitude={0.016}
        bobFrequency={1.3}
        cameraHeight={0.18}
      />

      {/* Bright greenhouse daylight */}
      <ambientLight color="#d4f0d8" intensity={6} />
      <directionalLight
        color="#fff8e0"
        intensity={4}
        position={[2, 4, 1]}
        castShadow
      />
      {/* Soft fill from opposite side */}
      <directionalLight color="#c8e8ff" intensity={1.5} position={[-2, 2, -2]} />

      {/* ── Zen garden raked sand area ── */}
      {/* Raised border frame */}
      <mesh position={[0, 0.06, -0.9]} receiveShadow castShadow>
        <boxGeometry args={[2.4, 0.12, 1.6]} />
        <meshStandardMaterial color="#7a6248" roughness={0.9} />
      </mesh>
      {/* Sand fill */}
      <mesh position={[0, 0.13, -0.9]} receiveShadow>
        <boxGeometry args={[2.2, 0.02, 1.4]} />
        <meshStandardMaterial color="#e8d8b8" roughness={1} />
      </mesh>
      {/* Raked lines in sand */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={`rake-${i}`} position={[0, 0.14, -1.55 + i * 0.22]} receiveShadow>
          <boxGeometry args={[2.18, 0.005, 0.04]} />
          <meshStandardMaterial color="#d4c4a2" roughness={1} />
        </mesh>
      ))}

      {/* ── Zen stones ── */}
      <mesh position={[-0.4, 0.16, -0.7]} castShadow receiveShadow>
        <sphereGeometry args={[0.09, 8, 6]} />
        <meshStandardMaterial color="#888" roughness={0.7} />
      </mesh>
      <mesh position={[-0.2, 0.155, -1.1]} castShadow receiveShadow>
        <sphereGeometry args={[0.07, 8, 6]} />
        <meshStandardMaterial color="#999" roughness={0.7} />
      </mesh>
      <mesh position={[0.35, 0.165, -0.85]} castShadow receiveShadow>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color="#777" roughness={0.8} />
      </mesh>
      <mesh position={[0.55, 0.14, -1.2]} castShadow receiveShadow>
        <sphereGeometry args={[0.055, 8, 6]} />
        <meshStandardMaterial color="#aaa" roughness={0.6} />
      </mesh>

      {/* ── Bamboo cluster (NW corner) ── */}
      <BambooCluster position={[-2.4, 0, -2.4]} />
      <BambooCluster position={[-2.1, 0, -2.7]} />
      <BambooCluster position={[-2.7, 0, -2.1]} />

      {/* ── Potted plants ── */}
      <Pot position={[2.4, 0, -2.2]} plantColor="#2d7a3a" tallness={0.5} />
      <Pot position={[2.6, 0, -1.5]} plantColor="#3a8a2a" tallness={0.7} />
      <Pot position={[-2.5, 0, 1.8]} plantColor="#4a9030" tallness={0.4} />
      <Pot position={[2.5, 0, 1.6]} plantColor="#2a6828" tallness={0.6} />

      {/* ── Low wooden bench ── */}
      <mesh position={[0, 0.2, 1.4]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.06, 0.35]} />
        <meshStandardMaterial color="#7a5230" roughness={0.7} />
      </mesh>
      {([-0.48, 0.48] as number[]).map((x) => (
        <mesh key={`benchleg-${x}`} position={[x, 0.1, 1.4]} castShadow>
          <boxGeometry args={[0.07, 0.2, 0.3]} />
          <meshStandardMaterial color="#6a4220" roughness={0.8} />
        </mesh>
      ))}

      {/* ── Stone lantern ── */}
      <mesh position={[0.9, 0, -0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.5, 8]} />
        <meshStandardMaterial color="#8a8070" roughness={0.9} />
      </mesh>
      <mesh position={[0.9, 0.38, -0.1]} castShadow>
        <boxGeometry args={[0.28, 0.06, 0.28]} />
        <meshStandardMaterial color="#8a8070" roughness={0.9} />
      </mesh>
      <mesh position={[0.9, 0.55, -0.1]} castShadow>
        <boxGeometry args={[0.22, 0.24, 0.22]} />
        <meshStandardMaterial color="#9a9080" roughness={0.9} />
      </mesh>
      <mesh position={[0.9, 0.78, -0.1]} castShadow>
        <coneGeometry args={[0.18, 0.18, 4]} />
        <meshStandardMaterial color="#6a6858" roughness={0.9} />
      </mesh>
      <pointLight color="#ffd080" intensity={1.5} distance={3} position={[0.9, 0.55, -0.1]} />

      {/* ── Hanging vines on glass walls ── */}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={`vine-n-${i}`} position={[-1.6 + i * 0.8, 1.4, -3.15]} castShadow>
          <boxGeometry args={[0.04, 0.6 + Math.sin(i) * 0.2, 0.04]} />
          <meshStandardMaterial color="#2d6e30" roughness={1} />
        </mesh>
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <mesh key={`vine-e-${i}`} position={[3.15, 1.3, -1.2 + i * 0.8]} castShadow>
          <boxGeometry args={[0.04, 0.5 + Math.cos(i) * 0.15, 0.04]} />
          <meshStandardMaterial color="#346630" roughness={1} />
        </mesh>
      ))}

      {/* ── Small water basin ── */}
      <mesh position={[-1.2, 0.08, 0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.25, 0.16, 12]} />
        <meshStandardMaterial color="#6a7060" roughness={0.7} />
      </mesh>
      <mesh position={[-1.2, 0.16, 0.1]}>
        <cylinderGeometry args={[0.24, 0.24, 0.02, 12]} />
        <meshStandardMaterial color="#4488aa" roughness={0.1} metalness={0.4} transparent opacity={0.8} />
      </mesh>
    </Room>
  )
}

function BambooCluster({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {([
        [0, 0],
        [0.15, 0.1],
        [-0.1, 0.18],
        [0.22, -0.1],
      ] as [number, number][]).map(([ox, oz], i) => (
        <mesh key={i} position={[ox, 1.0, oz]} castShadow>
          <cylinderGeometry args={[0.03, 0.035, 2.0, 6]} />
          <meshStandardMaterial color={['#6aab40', '#5a9a38', '#7ab848', '#4e8830'][i]} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function Pot({
  position,
  plantColor,
  tallness,
}: {
  position: [number, number, number]
  plantColor: string
  tallness: number
}) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.1, 0.22, 10]} />
        <meshStandardMaterial color="#b06030" roughness={0.9} />
      </mesh>
      {/* soil */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 10]} />
        <meshStandardMaterial color="#3a2010" roughness={1} />
      </mesh>
      {/* plant mass */}
      <mesh position={[0, 0.12 + tallness / 2, 0]} castShadow>
        <sphereGeometry args={[0.18 + tallness * 0.08, 8, 6]} />
        <meshStandardMaterial color={plantColor} roughness={1} />
      </mesh>
    </group>
  )
}

function useGlassTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#c8ecd8'
    ctx.fillRect(0, 0, 128, 128)
    // Grid lines simulating greenhouse panes
    ctx.strokeStyle = '#90c0a0'
    ctx.lineWidth = 3
    for (let x = 0; x <= 128; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke()
    }
    for (let y = 0; y <= 128; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke()
    }
    const texture = new CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set(2, 1)
    return texture
  }, [])
}

function useSandTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#c8b898'
    ctx.fillRect(0, 0, 128, 128)
    // subtle noise dots
    for (let i = 0; i < 400; i++) {
      const x = Math.random() * 128
      const y = Math.random() * 128
      ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`
      ctx.fillRect(x, y, 1, 1)
    }
    const texture = new CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set(3, 3)
    return texture
  }, [])
}
