import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { dirtFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { MeshReflectorMaterial } from '@react-three/drei'

export function Winter() {
  return (
    <Room
      skybox="/winter-skybox-dark.webp"
      // skyboxDarken={0.9}
      skyboxTint="#0d2349"
      skyboxTintAmount={0.5}
      skyboxYOffset={50}
      hideWalls
      position={[0, 0, 0]}
      customFloor={<FrozenLake />}>
      <FootstepSound sound={dirtFootstep} />
      <LocomotionConfig
        speed={0.5}
        bobAmplitude={0.01}
        bobFrequency={1.3}
        cameraHeight={0.17}
      />

      <SpawnPoint position={[0, 0.24, 1.64]} rotation={[0, Math.PI, 0]} />

      <ambientLight color="#3c4856" intensity={1.5} />
      <spotLight
        color="#8ab4d8"
        intensity={100}
        penumbra={1}
        angle={Math.PI}
        position={[-3, 8.96, 2]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-bias={-0.001}
      />
      <pointLight
        color="#304d77"
        intensity={10}
        distance={12}
        position={[0.06, 1.5, 1.25]}
      />

      <FrozenCircle position={[0, 0, 0.8]} width={4.5} depth={2.8} />

      <Snowfall />

      {/* Background trees — slightly smaller, less snow (more distance) */}
      <SnowPine position={[-1.33, 0, -1.78]} scale={1.3} snowAmount={0.6} />
      <SnowPine position={[-1.54, 0, 1.73]} scale={1.3} snowAmount={0.6} />
      <SnowPine position={[1.6, 0, -1.8]} scale={1.2} snowAmount={0.6} />
      <SnowPine position={[2.1, 0, 1.04]} scale={1.2} snowAmount={0.6} />
      <SnowPine position={[-2.25, 0, -0.53]} scale={1.2} snowAmount={0.6} />
      <SnowPine position={[0.0, 0, -2.2]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[1.11, 0, 1.56]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-0.02, 0, 3.34]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[1.62, 0, -0.49]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-1.49, 0, 0.51]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-2.5, 0, -2.0]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[-2.42, 0, 2.46]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[2.4, 0, 2.34]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[2.06, 0, -2.93]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[3.25, 0, -0.22]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[-1.79, 0, 3.13]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[-1.0, 0, -2.8]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-2.95, 0, -0.98]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-2.91, 0, 1.33]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-0.4, 0, 2.33]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[0.95, 0, 2.89]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[2.75, 0, -1.2]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[1.0, 0, -3.0]} scale={1.0} snowAmount={0.6} />
    </Room>
  )
}

// Frozen lake — dark reflective surface
function FrozenLake() {
  return (
    <>
      <CuboidCollider args={[10, 0.01, 10]} position={[0, -0.12, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#dce8f0" roughness={1} metalness={0} />
        {/* <MeshReflectorMaterial
          mirror={0.4}
          mixStrength={3}
          resolution={512}
          color="#0d1a2e"
          roughness={0.9}
          metalness={0.2}
        /> */}
      </mesh>
    </>
  )
}

// Frozen lake clearing surrounded by a raised snow border
function FrozenCircle({
  position = [0, 0, 0] as [number, number, number],
  width = 4.5,
  depth = 2.8,
}: {
  position?: [number, number, number]
  width?: number
  depth?: number
}) {
  const iceRadius = Math.min(width, depth) * 0.3
  const iceY = 0.005

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        {/* Exposed frozen lake — flat dark ice in the center */}
        <mesh
          receiveShadow
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, iceY, -1]}>
          <circleGeometry args={[iceRadius, 32]} />
          <MeshReflectorMaterial
            mirror={0.4}
            mixStrength={3}
            resolution={512}
            color="#0d1a2e"
            roughness={0.9}
            metalness={0.2}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

// Snow-covered pine tree
function SnowPine({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  snowAmount = 0.85,
}: {
  position?: [number, number, number]
  scale?: number
  snowAmount?: number
}) {
  const s = scale
  // Tiers from bottom to top: [yCenter, radius, height]
  const tiers: [number, number, number][] = [
    [0.28 * s, 0.32 * s, 0.38 * s],
    [0.52 * s, 0.26 * s, 0.38 * s],
    [0.74 * s, 0.2 * s, 0.35 * s],
    [0.94 * s, 0.15 * s, 0.32 * s],
    [1.11 * s, 0.1 * s, 0.28 * s],
    [1.26 * s, 0.06 * s, 0.22 * s],
  ]

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        <CuboidCollider
          args={[0.04 * s, 0.22 * s, 0.04 * s]}
          position={[0, 0.22 * s, 0]}
        />
        {/* Dark trunk */}
        <mesh position={[0, 0.1 * s, 0]} castShadow>
          <cylinderGeometry args={[0.022 * s, 0.035 * s, 0.22 * s, 6]} />
          <meshStandardMaterial color="#0d0c0a" roughness={1} />
        </mesh>
        {tiers.map(([y, r, h], i) => {
          const isTop = i >= tiers.length - 2
          // Dark pine underneath
          return (
            <group key={i}>
              <mesh position={[0, y, 0]} castShadow>
                <coneGeometry args={[r, h, 7]} />
                <meshStandardMaterial
                  color={isTop ? '#1a2e1a' : '#0f1c0f'}
                  roughness={1}
                />
              </mesh>
              {/* Snow cap on top of each tier */}
              <mesh position={[0, y + h * 0.28, 0]} castShadow receiveShadow>
                <coneGeometry args={[r * snowAmount, h * 0.45, 7]} />
                <meshStandardMaterial
                  color="#e8f2f8"
                  roughness={1}
                  metalness={0}
                />
              </mesh>
            </group>
          )
        })}
        {/* Snow tip */}
        <mesh position={[0, 1.36 * s, 0]} castShadow>
          <coneGeometry args={[0.025 * s, 0.12 * s, 5]} />
          <meshStandardMaterial color="#eef5fa" roughness={1} />
        </mesh>
      </group>
    </RigidBody>
  )
}

// Falling snowflake particles
function Snowfall() {
  const count = 9000
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const time = useRef(0)
  const flakes = React.useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 10,
      y: Math.random() * 3.0,
      z: (Math.random() - 0.5) * 10,
      // wide size range: tiny specks up to chunky flakes
      r: 0.003 + Math.pow(Math.random(), 3) * 0.012,
      speed: 0.2 + Math.random() * 0.5,
      // strong, mostly-horizontal wind drift with per-flake variation
      windX: 0.5 + Math.random() * 0.8,
      windZ: (Math.random() - 0.5) * 0.3,
      // phase offset for wind gusting oscillation
      phase: Math.random() * Math.PI * 2,
    }))
  }, [])

  const dummy = React.useMemo(() => new THREE.Object3D(), [])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    time.current += delta
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i]
      // gust: oscillating wind multiplier so snow surges in waves
      const gust = 1 + 0.6 * Math.sin(time.current * 1.1 + f.phase)
      f.y -= f.speed * delta
      f.x += f.windX * gust * delta
      f.z += f.windZ * delta
      if (f.y < -0.2 || f.x > 5 || f.x < -5) {
        f.y = 3.0
        f.x = (Math.random() - 0.5) * 10
        f.z = (Math.random() - 0.5) * 10
      }
      dummy.position.set(f.x, f.y, f.z)
      dummy.scale.setScalar(f.r * 100)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      frustumCulled={false}>
      <sphereGeometry args={[0.01, 4, 3]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#aaccee"
        emissiveIntensity={1.5}
      />
    </instancedMesh>
  )
}
