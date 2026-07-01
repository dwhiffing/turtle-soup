import React, { useMemo, useState } from 'react'
import { Object3D } from 'three'
import { Path, Shape } from 'three'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { LocomotionConfig } from '../system/locomotion'
import { useWoodTexture } from '../entities/cellar/woodTexture'
import { NightSkybox } from '../entities/bedroom/nightSkybox'
import { RigidBody } from '@react-three/rapier'
import { MeshReflectorMaterial } from '@react-three/drei'
import { FootstepSound, woodFootstep } from '../system/footsteps'

export function Attic() {
  const [spotTarget, setSpotTarget] = useState<Object3D | undefined>(undefined)
  const floorWood = useWoodTexture(3, 3)
  const wallWood = useWoodTexture(4, 4)

  return (
    <Room
      position={[0, 0, 0]}
      roomHeight={1.85}
      hideCeiling
      hideSouthWall
      wallTexture={wallWood.map}
      wallMaterialProps={{ ...wallWood, color: '#e4d1c4', roughness: 0.95 }}
      floorTexture={floorWood.map}
      floorMaterialProps={{ ...floorWood, color: '#c09050', roughness: 0.9 }}>
      <SpawnPoint
        position={[-0.67, 0.1, 1.31]}
        rotation={[0, Math.PI - 0.2, 0]}
      />
      <FootstepSound sound={woodFootstep} />

      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.0175}
        bobFrequency={1.1}
        cameraHeight={0.18}
        stepOffset={200}
      />
      <NightSkybox />

      {/* Single bare bulb hanging from peak */}
      <ambientLight color="#e8c870" intensity={0.2} />
      <pointLight
        color="#e8c870"
        distance={2}
        intensity={3}
        position={[0, 0.92, 0.39]}
      />
      <spotLight
        castShadow
        color="#4b616f"
        distance={500}
        intensity={150}
        penumbra={1}
        position={[0.03, 0.69, -3.01]}
        shadow-mapSize={[4096, 4096]}
        target={spotTarget}
      />
      <object3D ref={setSpotTarget} position={[0, 0.57, 0]} />

      <BulbFitting position={[0, 0.96, 0.38]} />
      <Rafters />
      <RidgeBeam />

      <RoofPanel side="left" />
      <RoofPanel side="right" />
      <DuctRun position={[-1.42, 0.35, -0.03]} />
      <GableWall />
      <FloorMirror
        position={[-0.64, 0.02, 0.08]}
        rotation={[-0.72, 0.29, 0.21]}
      />
      <FloorMirror
        position={[0.38, 0.02, 0.51]}
        rotation={[
          -2.9294928299024234, -1.0355868464811029, -2.913867249262819,
        ]}
      />
      <StorageBox
        position={[-0.91, 0.29, -0.6]}
        rotation={[-3.14, 1.44, -3.14]}
      />
      <StorageBox position={[-0.9, 0.01, -0.64]} rotation={[0, 0.2, 0]} />
      <StorageBox position={[0.9, 0.0, -1.0]} rotation={[0, -0.3, 0]} />
      <StorageBox position={[1.1, 0.0, 0.4]} rotation={[0, 0.5, 0]} />
    </Room>
  )
}

function BulbFitting({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Cord */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.75, 6]} />
        <meshStandardMaterial color="#1a1208" roughness={1} />
      </mesh>
      {/* Socket */}
      <mesh position={[0, 0.035, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.04, 8]} />
        <meshStandardMaterial color="#2a2010" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.03, 8]} />
        <meshStandardMaterial color="#2a2010" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.017, 0.017, 0.02, 6]} />
        <meshStandardMaterial
          color="#fff8e0"
          emissive="#e8c060"
          emissiveIntensity={2}
          transparent
          opacity={0.85}
          roughness={0.0}
        />
      </mesh>
      {/* Bulb glass */}
      <mesh position={[0, -0.045, 0]}>
        <sphereGeometry args={[0.038, 10, 10]} />
        <meshStandardMaterial
          color="#fff8e0"
          emissive="#e8c060"
          emissiveIntensity={2}
          transparent
          opacity={0.85}
          roughness={0.0}
        />
      </mesh>
    </group>
  )
}

function RidgeBeam() {
  // Long axis is Z (4.2m); side faces have U along Z, so tile along Z
  const wood = useWoodTexture(0.1, 10)
  return (
    <mesh position={[0, 1.58, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.1, 0.12, 4.2]} />
      <meshStandardMaterial {...wood} color="#3d1f08" roughness={0.9} />
    </mesh>
  )
}

// Angled roof panels using custom geometry on each side
function RoofPanel({ side }: { side: 'left' | 'right' }) {
  const sign = side === 'left' ? -1 : 1
  // Angle: peak at y=1.8 x=0, eave at y=0.6 x=±2
  const angle = Math.atan2(1.8 - 0.6, 2.0) // ~31 deg
  const panelLength = Math.sqrt(2.0 ** 2 + 1.2 ** 2)
  // Top/bottom faces: U along X (slope), V along Z (ridge length)
  const wood = useWoodTexture(
    Math.round(panelLength / 0.3),
    Math.round(4.2 / 0.3),
  )

  return (
    <RigidBody type="fixed">
      <mesh
        position={[sign * 1.0, 1, 0]}
        rotation={[0, 0, -sign * angle]}
        castShadow
        receiveShadow>
        <boxGeometry args={[panelLength, 0.04, 4.2]} />
        <meshStandardMaterial {...wood} color="#3d1f08" roughness={0.88} />
      </mesh>
    </RigidBody>
  )
}

function Rafters() {
  const positions = [-1.6, -0.8, 0, 0.8, 1.6]
  return (
    <>
      {positions.map((z) => (
        <Rafter key={z} z={z} />
      ))}
    </>
  )
}

function Rafter({ z }: { z: number }) {
  // Two angled beams meeting at the peak
  const angle = Math.atan2(1.8 - 0.6, 2.0)
  const len = Math.sqrt(2.0 ** 2 + 1.2 ** 2)
  // Repeat so grain runs along the beam length; ~0.3m per tile
  const rafterWood = useWoodTexture(0.1, 8, Math.PI / 2)
  const tieWood = useWoodTexture(0.1, 12, Math.PI / 2)
  return (
    <group position={[0, 1, z]}>
      {/* Left rafter */}
      <mesh
        position={[-1.0, 0, 0]}
        rotation={[0, 0, angle]}
        castShadow
        receiveShadow>
        <boxGeometry args={[len, 0.07, 0.06]} />
        <meshStandardMaterial
          {...rafterWood}
          color="#6b3a18"
          roughness={0.92}
        />
      </mesh>
      {/* Right rafter */}
      <mesh
        position={[1.0, 0, 0]}
        rotation={[0, 0, -angle]}
        castShadow
        receiveShadow>
        <boxGeometry args={[len, 0.07, 0.06]} />
        <meshStandardMaterial
          {...rafterWood}
          color="#6b3a18"
          roughness={0.92}
        />
      </mesh>
      {/* Collar tie (horizontal brace) */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.05, 0.05]} />
        <meshStandardMaterial
          {...tieWood}
          color="#6b3a18"
          roughness={0.8}
          metalness={0.4}
        />
      </mesh>
    </group>
  )
}

function DuctRun({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main duct tube */}
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.7, 10]} />
        <meshStandardMaterial color="#b8b0a0" roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Duct connector box */}
      <mesh position={[0, -0.2, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.28, 0.26, 0.1]} />
        <meshStandardMaterial color="#9a9488" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  )
}

function GableWall() {
  const wallWood = useWoodTexture(2, 2)

  const mat = { ...wallWood, color: '#e4d1c4', roughness: 0.95 }

  const shape = useMemo(() => {
    const s = new Shape()
    s.moveTo(-2, -0.5)
    s.lineTo(2, -0.5)
    s.lineTo(2, 1.85)
    s.lineTo(-2, 1.85)
    s.closePath()
    const hole = new Path()
    hole.absarc(0, 0.72, 0.32, 0, Math.PI * 2, false)
    s.holes.push(hole)
    return s
  }, [])

  const z = -1.98
  return (
    <group>
      {/* Flat wall face facing player */}
      <mesh position={[0, 0, z]} castShadow receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial {...(mat as any)} />
      </mesh>
      {/* Flat wall face facing outward */}
      <mesh position={[0, 0, z - 0.1]} rotation={[0, Math.PI, 0]}>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial {...(mat as any)} />
      </mesh>
      {/* Window sill/reveal — ring of thickness around the hole */}
      <mesh position={[0, 0.72, z - 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.1, 24, 1, true]} />
        <meshLambertMaterial side={2} color={'#5f5f62'} />
      </mesh>
      {/* Floor blocker along the base of the wall */}
      <mesh position={[0, -0.1, z - 0.05]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.8, 0.3]} />
        <meshStandardMaterial color="#000000" roughness={1} />
      </mesh>
      {/* Cross divider */}
      <mesh position={[0, 0.72, z - 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.65, 0.03, 0.025]} />
        <meshStandardMaterial color="#856c47" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.72, z - 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.03, 0.65, 0.025]} />
        <meshStandardMaterial color="#856c47" roughness={0.8} />
      </mesh>
    </group>
  )
}

function StorageBox({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale * 0.28
  const color = '#8a7a60'
  return (
    <RigidBody type="fixed">
      <group position={position} rotation={rotation}>
        {/* Box body */}
        <mesh position={[0, s / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[s * 1.3, s, s]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>

        {/* Tape strip */}
        <mesh position={[0, s / 2, s * 0.501]}>
          <boxGeometry args={[s * 0.15, s * 0.9, 0.002]} />
          <meshStandardMaterial color="#c8b870" roughness={0.7} />
        </mesh>
      </group>
    </RigidBody>
  )
}

function FloorMirror({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
}) {
  const frameWood = useWoodTexture(1, 3)
  // Mirror: 0.55 wide, 1.4 tall — ellipse approximated with high-segment circle scaled
  const rx = 0.28 * 0.85 * 0.85
  const ry = 0.7 * 0.85 * 0.85
  const centerY = ry + 0.04 // sits just above floor

  const ft = 0.03 // frame thickness
  const frx = rx + ft
  const fry = ry + ft

  const frameShape = useMemo(() => {
    const segments = 64
    const outer = new Shape()
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2
      i === 0
        ? outer.moveTo(Math.cos(a) * frx, Math.sin(a) * fry)
        : outer.lineTo(Math.cos(a) * frx, Math.sin(a) * fry)
    }
    outer.closePath()
    const hole = new Shape()
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2
      i === 0
        ? hole.moveTo(Math.cos(a) * rx, Math.sin(a) * ry)
        : hole.lineTo(Math.cos(a) * rx, Math.sin(a) * ry)
    }
    hole.closePath()
    outer.holes.push(hole)
    return outer
  }, [])

  return (
    <group position={position} rotation={rotation}>
      {/* Dark wood backing — scaled cylinder as oval disc */}
      <mesh
        castShadow
        position={[0, centerY, -0.013]}
        scale={[frx, 1, fry]}
        rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.025, 64, 1]} />
        <meshStandardMaterial {...frameWood} color="#3a1e08" roughness={0.95} />
      </mesh>
      {/* Mirror glass */}
      <mesh castShadow position={[0, centerY, 0]} scale={[1, ry / rx, 1]}>
        <circleGeometry args={[rx, 64]} />
        <MeshReflectorMaterial
          resolution={512}
          mirror={1}
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>
      {/* Wooden oval frame ring (sits in front) */}
      <mesh castShadow position={[0, centerY, 0.002]}>
        <shapeGeometry args={[frameShape]} />
        <meshStandardMaterial {...frameWood} color="#3d1f08" roughness={0.95} />
      </mesh>
      {/* Stand legs */}
      <mesh castShadow position={[-0.18, 0.18, -0.02]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.03, 0.38, 0.03]} />
        <meshStandardMaterial {...frameWood} color="#3d1f08" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.18, 0.18, -0.02]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.03, 0.38, 0.03]} />
        <meshStandardMaterial {...frameWood} color="#3d1f08" roughness={0.85} />
      </mesh>
    </group>
  )
}
