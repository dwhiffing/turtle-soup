import React, { useRef, useState } from 'react'
import * as THREE from 'three'
import { Object3D } from 'three'
import { useFrame } from '@react-three/fiber'
import type { PointLight, SpotLight } from 'three'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { dirtFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'
import { useGLTF } from '@react-three/drei'

export function Journey() {
  const [spotTarget, setSpotTarget] = useState<Object3D | undefined>(undefined)

  return (
    <Room
      skybox={asset('/swamp-skybox.webp')}
      skyboxDarken={0.85}
      skyboxTint="#0a0d14"
      skyboxTintAmount={0.7}
      hideWalls
      position={[0, 0, 0]}
      customFloor={<RoadFloor />}>
      <FootstepSound sound={dirtFootstep} />
      <LocomotionConfig
        speed={0.9}
        bobAmplitude={0.012}
        bobFrequency={1.5}
        cameraHeight={0.16}
      />

      <SpawnPoint position={[0, 0.05, 1.5]} rotation={[0, Math.PI, 0]} />

      {/* Dark ambient night light */}
      <ambientLight color="#28394a" intensity={1} />
      <HeadlightPointLight position={[0.5, 0.28, -1.28]} baseIntensity={2} />
      <HeadlightPointLight position={[0.88, 0.28, -1.27]} baseIntensity={2} />
      <BlinkingRedLight position={[0.55, 0.28, 0.41]} />
      <BlinkingRedLight position={[1.03, 0.28, 0.41]} />

      <FlickeringSpotLight target={spotTarget} />
      <object3D ref={setSpotTarget} position={[0.34, 0.33, -5.54]} />
      <DustMotes />

      <Car position={[0.76, 0, -0.42]} rotation={[3.14, -0.0349, 3.14]} />

      {/* Powerlines — both sides, poles between lamp positions */}
      <PowerLine x={-1.5} />
      <PowerLine x={1.5} />

      {/* Street lamps — left side (negative X), arm points outward */}
      <StreetLamp position={[-1.2, 0, 5.1]} />
      <StreetLamp position={[-1.2, 0, 2.8]} />
      <StreetLamp position={[-1.2, 0, 0.5]} />
      <StreetLamp position={[-1.2, 0, -1.8]} />
      <StreetLamp position={[-1.2, 0, -4.1]} />
      <StreetLamp position={[-1.2, 0, -6.4]} />
      <StreetLamp position={[1.2, 0, 5.1]} flipX />
      <StreetLamp position={[1.2, 0, 2.8]} flipX />
      <StreetLamp position={[1.2, 0, 0.5]} flipX />
      <StreetLamp position={[1.2, 0, -1.8]} flipX />
      <StreetLamp position={[1.2, 0, -4.1]} flipX />
      <StreetLamp position={[1.2, 0, -6.4]} flipX />

      {/* Pine forest — left side */}
      <PineTree position={[-2.2, 0, 12.5]} scale={1.4} />
      <PineTree position={[-3.05, 0, 11.8]} scale={1.6} />
      <PineTree position={[-2.55, 0, 11.0]} scale={1.5} />
      <PineTree position={[-3.56, 0, 10.2]} scale={1.3} />
      <PineTree position={[-2.72, 0, 9.4]} scale={1.7} />
      <PineTree position={[-3.89, 0, 8.6]} scale={1.2} />
      <PineTree position={[-2.37, 0, 7.8]} scale={1.4} />
      <PineTree position={[-3.39, 0, 7.0]} scale={1.6} />
      <PineTree position={[-2.88, 0, 6.2]} scale={1.3} />
      <PineTree position={[-4.06, 0, 5.4]} scale={1.1} />
      <PineTree position={[-2.2, 0, 4.6]} scale={1.4} />
      <PineTree position={[-3.05, 0, 3.8]} scale={1.6} />
      <PineTree position={[-3.89, 0, 2.1]} scale={1.2} />
      <PineTree position={[-2.55, 0, 1.3]} scale={1.5} />
      <PineTree position={[-3.56, 0, 0.5]} scale={1.3} />
      <PineTree position={[-2.72, 0, -0.4]} scale={1.7} />
      <PineTree position={[-4.06, 0, -1.1]} scale={1.1} />
      <PineTree position={[-2.37, 0, -2.0]} scale={1.4} />
      <PineTree position={[-3.39, 0, -2.8]} scale={1.6} />
      <PineTree position={[-2.88, 0, -3.5]} scale={1.3} />
      <PineTree position={[-4.41, 0, -4.0]} scale={1.5} />
      <PineTree position={[-2.2, 0, -4.8]} scale={1.4} />
      <PineTree position={[-3.05, 0, -5.6]} scale={1.6} />
      <PineTree position={[-2.55, 0, -6.4]} scale={1.5} />
      <PineTree position={[-3.56, 0, -7.2]} scale={1.3} />
      <PineTree position={[-2.72, 0, -8.0]} scale={1.7} />
      <PineTree position={[-3.89, 0, -8.8]} scale={1.2} />
      <PineTree position={[-2.37, 0, -9.6]} scale={1.4} />
      <PineTree position={[-3.39, 0, -10.4]} scale={1.6} />
      <PineTree position={[-2.88, 0, -11.2]} scale={1.3} />
      <PineTree position={[-4.06, 0, -12.0]} scale={1.1} />
      {/* deeper forest left */}
      <PineTree position={[-5.08, 0, 12.0]} scale={1.8} />
      <PineTree position={[-5.94, 0, 10.0]} scale={2.0} />
      <PineTree position={[-5.42, 0, 8.0]} scale={1.9} />
      <PineTree position={[-6.1, 0, 6.0]} scale={1.7} />
      <PineTree position={[-5.08, 0, 4.0]} scale={1.8} />
      <PineTree position={[-5.94, 0, 2.0]} scale={2.0} />
      <PineTree position={[-5.08, 0, 3.0]} scale={1.8} />
      <PineTree position={[-5.94, 0, 1.5]} scale={2.0} />
      <PineTree position={[-5.42, 0, -0.5]} scale={1.9} />
      <PineTree position={[-6.1, 0, -2.5]} scale={1.7} />
      <PineTree position={[-5.08, 0, -4.5]} scale={1.8} />
      <PineTree position={[-5.94, 0, -6.5]} scale={2.0} />
      <PineTree position={[-5.42, 0, -8.5]} scale={1.9} />
      <PineTree position={[-6.1, 0, -10.5]} scale={1.7} />
      <PineTree position={[-5.08, 0, -12.5]} scale={1.8} />

      {/* Pine forest — right side */}
      <PineTree position={[2.2, 0, 12.2]} scale={1.5} />
      <PineTree position={[3.22, 0, 11.5]} scale={1.3} />
      <PineTree position={[2.55, 0, 10.7]} scale={1.6} />
      <PineTree position={[3.72, 0, 9.9]} scale={1.2} />
      <PineTree position={[2.72, 0, 9.1]} scale={1.4} />
      <PineTree position={[3.39, 0, 8.3]} scale={1.7} />
      <PineTree position={[2.55, 0, 7.5]} scale={1.3} />
      <PineTree position={[3.89, 0, 6.7]} scale={1.5} />
      <PineTree position={[3.05, 0, 5.9]} scale={1.6} />
      <PineTree position={[2.2, 0, 5.1]} scale={1.5} />
      <PineTree position={[3.22, 0, 4.3]} scale={1.3} />
      <PineTree position={[2.2, 0, 3.2]} scale={1.5} />
      <PineTree position={[3.22, 0, 2.5]} scale={1.3} />
      <PineTree position={[2.55, 0, 1.5]} scale={1.6} />
      <PineTree position={[3.72, 0, 0.7]} scale={1.2} />
      <PineTree position={[2.72, 0, -0.2]} scale={1.4} />
      <PineTree position={[3.39, 0, -1.2]} scale={1.7} />
      <PineTree position={[2.55, 0, -2.1]} scale={1.3} />
      <PineTree position={[3.89, 0, -3.0]} scale={1.5} />
      <PineTree position={[3.05, 0, -3.8]} scale={1.6} />
      <PineTree position={[2.2, 0, -4.6]} scale={1.5} />
      <PineTree position={[3.22, 0, -5.4]} scale={1.3} />
      <PineTree position={[2.55, 0, -6.2]} scale={1.6} />
      <PineTree position={[3.72, 0, -7.0]} scale={1.2} />
      <PineTree position={[2.72, 0, -7.8]} scale={1.4} />
      <PineTree position={[3.39, 0, -8.6]} scale={1.7} />
      <PineTree position={[2.55, 0, -9.4]} scale={1.3} />
      <PineTree position={[3.89, 0, -10.2]} scale={1.5} />
      <PineTree position={[3.05, 0, -11.0]} scale={1.6} />
      <PineTree position={[2.2, 0, -11.8]} scale={1.5} />
      {/* deeper forest right */}
      <PineTree position={[5.25, 0, 12.0]} scale={1.9} />
      <PineTree position={[5.75, 0, 10.0]} scale={2.1} />
      <PineTree position={[5.08, 0, 8.0]} scale={1.8} />
      <PineTree position={[5.94, 0, 6.0]} scale={2.0} />
      <PineTree position={[5.25, 0, 4.0]} scale={1.9} />
      <PineTree position={[5.75, 0, 2.0]} scale={2.1} />
      <PineTree position={[5.25, 0, 2.8]} scale={1.9} />
      <PineTree position={[5.75, 0, 1.0]} scale={2.1} />
      <PineTree position={[5.08, 0, -0.8]} scale={1.8} />
      <PineTree position={[5.94, 0, -2.8]} scale={2.0} />
      <PineTree position={[5.25, 0, -4.8]} scale={1.9} />
      <PineTree position={[5.75, 0, -6.8]} scale={2.1} />
      <PineTree position={[5.08, 0, -8.8]} scale={1.8} />
      <PineTree position={[5.94, 0, -10.8]} scale={2.0} />
      <PineTree position={[5.25, 0, -12.8]} scale={1.9} />
    </Room>
  )
}

// Asphalt road floor
function RoadFloor() {
  return (
    <RigidBody type="fixed" colliders={false}>
      <CuboidCollider args={[10, 0.01, 14]} position={[0, 0, 0]} />
      {/* Main road surface */}
      <mesh receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.31, 0.02, 28]} />
        <meshStandardMaterial
          color="#1a1c1e"
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>
      {/* Road edge markings */}
      <mesh receiveShadow position={[-0.9075, 0.007, 0]}>
        <boxGeometry args={[0.06, 0.01, 28]} />
        <meshStandardMaterial color="#d4c97a" roughness={0.8} />
      </mesh>
      <mesh receiveShadow position={[0.9075, 0.007, 0]}>
        <boxGeometry args={[0.06, 0.01, 28]} />
        <meshStandardMaterial color="#d4c97a" roughness={0.8} />
      </mesh>
      {/* Center dashes */}
      {[
        -12, -10.5, -9, -7.5, -6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6, 7.5, 9,
        10.5, 12,
      ].map((z) => (
        <mesh key={z} receiveShadow position={[0, 0.001, z]}>
          <boxGeometry args={[0.04, 0.0186, 0.6]} />
          <meshStandardMaterial color="#d4c97a" roughness={0.8} />
        </mesh>
      ))}
      {/* Gravel shoulder left */}
      <mesh receiveShadow position={[-1.5, -0.005, 0]}>
        <boxGeometry args={[4.5, 0.01, 28]} />
        <meshStandardMaterial color="#2b2315" roughness={1} />
      </mesh>
      {/* Gravel shoulder right */}
      <mesh receiveShadow position={[1.5, -0.005, 0]}>
        <boxGeometry args={[4.5, 0.01, 28]} />
        <meshStandardMaterial color="#2b2315" roughness={1} />
      </mesh>
    </RigidBody>
  )
}

// Conical pine tree
function PineTree({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
}: {
  position?: [number, number, number]
  scale?: number
}) {
  const s = scale
  const tiers = [
    { y: 0.35 * s, r: 0.28 * s, h: 0.45 * s },
    { y: 0.65 * s, r: 0.22 * s, h: 0.42 * s },
    { y: 0.9 * s, r: 0.17 * s, h: 0.38 * s },
    { y: 1.12 * s, r: 0.12 * s, h: 0.32 * s },
    { y: 1.3 * s, r: 0.07 * s, h: 0.25 * s },
  ]
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        <CuboidCollider
          args={[0.04 * s, 0.2 * s, 0.04 * s]}
          position={[0, 0.2 * s, 0]}
        />
        {/* Trunk */}
        <mesh position={[0, 0.12 * s, 0]}>
          <cylinderGeometry args={[0.025 * s, 0.04 * s, 0.25 * s, 6]} />
          <meshStandardMaterial color="#3a2e1e" roughness={1} />
        </mesh>
        {/* Pine tiers */}
        {tiers.map((t, i) => (
          <mesh key={i} position={[0, t.y, 0]} castShadow>
            <coneGeometry args={[t.r, t.h, 7]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#1a3318' : '#1e3b1c'}
              roughness={1}
            />
          </mesh>
        ))}
      </group>
    </RigidBody>
  )
}

// Powerline with poles and drooping cables
function PowerLine({ x = -1.6 }: { x?: number }) {
  const polePositions = [
    -12.3, -10.0, -7.7, -5.4, -2.8, -0.65, 1.65, 3.95, 6.25, 8.55, 10.85, 13.15,
  ]
  const poleH = 1.8
  const crossH = poleH - 0.1
  const crossW = 0.3
  const wireOffsets = [-0.1, 0, 0.1]

  return (
    <group>
      {polePositions.map((z) => (
        <group key={z} position={[x, 0, z]}>
          {/* Pole */}
          <mesh position={[0, poleH / 2, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.025, poleH, 6]} />
            <meshStandardMaterial color="#3a3228" roughness={1} />
          </mesh>
          {/* Crossarm */}
          <mesh position={[0, crossH, 0]} castShadow>
            <boxGeometry args={[crossW, 0.018, 0.018]} />
            <meshStandardMaterial color="#3a3228" roughness={1} />
          </mesh>
          {/* Insulators */}
          {wireOffsets.map((ox) => (
            <mesh key={ox} position={[ox, crossH - 0.03, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.04, 5]} />
              <meshStandardMaterial
                color="#555"
                roughness={0.6}
                metalness={0.3}
              />
            </mesh>
          ))}
        </group>
      ))}
      {/* Wires between poles */}
      {wireOffsets.map((ox) =>
        polePositions.slice(0, -1).map((z, i) => {
          const nextZ = polePositions[i + 1]
          const span = nextZ - z
          const midZ = z + span / 2
          return (
            <mesh
              key={`${ox}-${z}`}
              position={[x + ox, crossH - 0.05, midZ]}
              rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.004, 0.004, span, 4]} />
              <meshStandardMaterial color="#222" roughness={0.8} />
            </mesh>
          )
        }),
      )}
    </group>
  )
}

// Returns a 0–1 multiplier for the headlight flicker pattern
function headlightMultiplier(t: number) {
  const cycle = t % 25
  if (cycle < 18.6) return 1
  if (cycle < 19.8)
    return 0.5 + 0.5 * Math.sin(t * 47) * Math.sin(t * 31) * Math.sin(t * 13)
  if (cycle < 24.8) return 0
  if (cycle < 25)
    return 0.5 + 0.5 * Math.sin(t * 47) * Math.sin(t * 31) * Math.sin(t * 13)
  return 1
}

function HeadlightPointLight({
  position,
  baseIntensity,
}: {
  position: [number, number, number]
  baseIntensity: number
}) {
  const ref = useRef<PointLight>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.intensity =
      baseIntensity * headlightMultiplier(clock.getElapsedTime())
  })
  return (
    <pointLight
      ref={ref}
      color="#708b9b"
      intensity={baseIntensity}
      distance={0.5}
      position={position}
    />
  )
}

const MOTE_COUNT = 80

function DustMotes() {
  const mesh = useRef<THREE.InstancedMesh>(null)

  // Each mote: random position in the beam volume, random drift velocity, random phase
  const motes = useRef(
    Array.from({ length: MOTE_COUNT }, () => ({
      x: 0.34 + (Math.random() - 0.5) * 0.8,
      y: 0.1 + Math.random() * 0.6,
      z: -1.2 - Math.random() * 4.2,
      vx: (Math.random() - 0.5) * 0.002,
      vy: (Math.random() - 0.5) * 0.001,
      vz: (Math.random() - 0.5) * 0.0015,
      phase: Math.random() * Math.PI * 2,
    })),
  )

  const dummy = useRef(new Object3D())
  const mat = useRef<THREE.MeshStandardMaterial>(null)

  useFrame(({ clock }) => {
    if (!mesh.current || !mat.current) return
    const t = clock.getElapsedTime()
    const flickerMul = headlightMultiplier(t)
    mat.current.opacity = 0.35 * flickerMul

    motes.current.forEach((m, i) => {
      // Drift
      m.x += m.vx
      m.y += m.vy + Math.sin(t * 0.4 + m.phase) * 0.000075
      m.z += m.vz

      // Wrap back into beam volume when drifting out
      if (m.x < -0.06 || m.x > 1.2) m.vx *= -1
      if (m.y < 0.08 || m.y > 0.75) m.vy *= -1
      if (m.z < -5.5 || m.z > -0.9) m.vz *= -1

      dummy.current.position.set(m.x, m.y, m.z)
      const s = 0.003 + Math.sin(t * 0.5 + m.phase) * 0.001
      dummy.current.scale.setScalar(s)
      dummy.current.updateMatrix()
      mesh.current!.setMatrixAt(i, dummy.current.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, MOTE_COUNT]}
      frustumCulled={false}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshStandardMaterial
        ref={mat}
        color="#c8dce8"
        emissive="#a0c0d8"
        emissiveIntensity={1.5}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </instancedMesh>
  )
}

function FlickeringSpotLight({ target }: { target: Object3D | undefined }) {
  const ref = useRef<SpotLight>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.intensity = 150 * headlightMultiplier(clock.getElapsedTime())
  })

  return (
    <spotLight
      ref={ref}
      castShadow
      color="#4b616f"
      angle={Math.PI / 2.5}
      distance={20}
      decay={1.2}
      intensity={150}
      penumbra={1}
      position={[0.72, 0.14, -1.19]}
      shadow-mapSize={[4096, 4096]}
      target={target}
    />
  )
}

function BlinkingRedLight({
  position,
}: {
  position: [number, number, number]
}) {
  const ref = useRef<PointLight>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    const pulse = Math.pow(Math.max(0, Math.sin(t * (Math.PI / 1.5))), 3)
    ref.current.intensity = 0.2 + pulse * 0.6
  })
  return (
    <pointLight
      ref={ref}
      color="#ff1122"
      intensity={0.8}
      distance={0.5}
      position={position}
    />
  )
}

// Street lamp post with glowing head
function StreetLamp({
  position = [0, 0, 0] as [number, number, number],
  flipX = false,
}: {
  position?: [number, number, number]
  flipX?: boolean
}) {
  const dir = flipX ? -1 : 1
  const armLen = 0.27
  const poleH = 1.1
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, poleH / 2, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.016, poleH, 6]} />
        <meshStandardMaterial color="#4a5260" roughness={0.7} metalness={0.4} />
      </mesh>
      {/* Arm */}
      <mesh
        position={[(dir * armLen) / 2, poleH - 0.01, 0]}
        rotation={[0, 0, (dir * Math.PI) / 2]}
        castShadow>
        <cylinderGeometry args={[0.009, 0.009, armLen, 5]} />
        <meshStandardMaterial color="#4a5260" roughness={0.7} metalness={0.4} />
      </mesh>
      {/* Lamp head housing */}
      <mesh position={[dir * armLen, poleH - 0.04, 0]} castShadow>
        <boxGeometry args={[0.055, 0.03, 0.045]} />
        <meshStandardMaterial color="#2e3540" roughness={0.5} metalness={0.5} />
      </mesh>
      {/* Bulb glow */}
      <mesh position={[dir * armLen, poleH - 0.058, 0]}>
        <sphereGeometry args={[0.018, 8, 6]} />
        <meshStandardMaterial
          color="#ffffc8"
          emissive="#ecf09a"
          emissiveIntensity={1}
        />
      </mesh>
      {/* Point light from lamp */}
      <pointLight
        position={[dir * armLen, poleH - 0.06, 0]}
        color="#dbcd89"
        intensity={3}
        distance={2.5}
      />
    </group>
  )
}

function Car(props: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  const { nodes, materials } = useGLTF(asset('/car.glb'))
  const n = nodes as any
  return (
    <group {...props} scale={[0.25, 0.25, 0.25]} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={n.Car2.geometry}
        material={materials.car2_mat}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  )
}
