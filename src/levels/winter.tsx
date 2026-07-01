import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { CanvasTexture, Object3D, RepeatWrapping } from 'three'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { dirtFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { useGLTF } from '@react-three/drei'
import { asset } from '../constants'
export function Winter() {
  const [spotTarget, setSpotTarget] = useState<Object3D | undefined>(undefined)
  return (
    <Room
      skybox={asset('/winter-skybox-dark.webp')}
      skyboxTint="#0d2349"
      skyboxTintAmount={0.5}
      skyboxYOffset={50}
      hideWalls
      position={[0, 0, 0]}
      customFloor={<FrozenLake />}>
      <FootstepSound sound={dirtFootstep} />
      <LocomotionConfig
        speed={0.35}
        bobAmplitude={0.01}
        bobFrequency={0.7}
        cameraHeight={0}
        stepOffset={200}
      />

      <SpawnPoint position={[0.27, 0.24, 1.01]} rotation={[0, Math.PI, 0]} />

      <ambientLight color="#3c4856" intensity={0.5} />
      <spotLight
        color="#8ab4d8"
        intensity={5}
        penumbra={0.1}
        distance={200}
        angle={Math.PI / 2.2}
        position={[-2.81, 4.5, 2]}
        castShadow
        shadow-mapSize={[10000, 10000]}
        shadow-bias={-0.001}
        target={spotTarget}
      />
      <object3D ref={setSpotTarget} position={[0.59, 0, -0.84]} />
      <pointLight
        color="#304d77"
        intensity={2}
        distance={5}
        position={[0.06, 1.5, 1.25]}
      />

      <Snowfall />
      <Igloo position={[0.26, -0.12, -0.88]} />
      <IglooLantern position={[0.55, -0.11, -1.13]} />
      <SleepingBag position={[0.22, -0.17, -1.09]} rotation={[0, 0.3, 0]} />

      {/* Background trees — slightly smaller, less snow (more distance) */}
      <SnowPine position={[-2.02, -0.125, -3.2]} scale={1.3} snowAmount={0.6} />
      <SnowPine position={[-3.7, -0.125, -2.05]} scale={1.3} snowAmount={0.6} />
      <SnowPine position={[-0.69, -0.125, 1.16]} scale={1.3} snowAmount={0.6} />
      <SnowPine position={[2.25, -0.125, -2.02]} scale={1.2} snowAmount={0.6} />
      <SnowPine position={[1.99, -0.125, 0.61]} scale={1.2} snowAmount={0.6} />
      <SnowPine position={[3.97, -0.125, 2.36]} scale={1.2} snowAmount={0.6} />
      <SnowPine
        position={[-2.25, -0.125, -0.53]}
        scale={1.2}
        snowAmount={0.6}
      />
      <SnowPine position={[0.0, -0.125, -2.2]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[1.11, -0.125, 1.56]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-0.02, -0.125, 3.34]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[1.62, -0.125, -0.49]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-1.49, -0.125, 0.51]} scale={1.0} snowAmount={0.6} />
      <SnowPine position={[-2.5, -0.125, -2.0]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[-2.65, -0.125, 0.43]} scale={1.5} snowAmount={0.6} />
      <SnowPine
        position={[-1.01, -0.125, -0.67]}
        scale={1.5}
        snowAmount={0.6}
      />
      <SnowPine position={[-1.93, -0.125, 1.76]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[3.39, -0.125, 1.26]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[3.54, -0.125, -2.47]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[2.4, -0.125, 2.34]} scale={1.5} snowAmount={0.6} />
      <SnowPine position={[2.06, -0.125, -2.93]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[0.72, -0.125, -4.12]} scale={1.4} snowAmount={0.6} />
      <SnowPine
        position={[-0.81, -0.125, -4.11]}
        scale={1.4}
        snowAmount={0.6}
      />
      <SnowPine
        position={[-0.26, -0.125, -5.66]}
        scale={1.4}
        snowAmount={0.6}
      />
      <SnowPine position={[3.25, -0.125, -0.22]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[1.84, -0.125, 3.21]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[-1.79, -0.125, 3.13]} scale={1.4} snowAmount={0.6} />
      <SnowPine position={[-1.0, -0.125, -2.8]} scale={1.1} snowAmount={0.6} />
      <SnowPine
        position={[-3.39, -0.125, -0.97]}
        scale={1.1}
        snowAmount={0.6}
      />
      <SnowPine position={[-2.91, -0.125, 1.33]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-0.4, -0.125, 2.33]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[0.95, -0.125, 2.89]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[0.46, -0.125, 4.57]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[3.44, -0.125, -1.2]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[4.14, -0.125, 0.23]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[5.3, -0.125, 2.19]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[1.26, -0.125, 4.05]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-0.79, -0.125, 3.88]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[-2.63, -0.125, 2.89]} scale={1.1} snowAmount={0.6} />
      <SnowPine position={[1.52, -0.125, -3.39]} scale={1.0} snowAmount={0.6} />
    </Room>
  )
}

// Frozen lake — dark reflective surface
function FrozenLake() {
  return (
    <>
      <CuboidCollider args={[10, 0.01, 10]} position={[0, -0.12, 0]} />
      <mesh
        receiveShadow
        castShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.12, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#dce8f0" roughness={1} metalness={0} />
      </mesh>
    </>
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
      // Skip flakes inside the igloo (center ~0.41, z ~-1.03, radius ~0.55)
      const dx = f.x - 0.41
      const dz = f.z - -1.03
      const inIgloo = dx * dx + dz * dz < 0.5 && f.y < 1.5
      if (f.y < -0.2 || f.x > 5 || f.x < -5 || inIgloo) {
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
        emissive="#788695"
        emissiveIntensity={0.5}
      />
    </instancedMesh>
  )
}

function Igloo(props: { position?: [number, number, number] }) {
  const { nodes, materials } = useGLTF(asset('/igloo.glb'))
  const _nodes = nodes as any
  return (
    <RigidBody type="fixed" colliders={false}>
      <group {...props} dispose={null}>
        {(() => {
          const r = 0.5
          const ox = 0.15
          const oz = -0.15
          const sideHalf = r * Math.sin(Math.PI / 8)
          const wallLength = 0.45
          // Vertices of side 0 (angle=0)
          const v0angle = -Math.PI / 8
          const v1angle = Math.PI / 8
          const v0x = Math.sin(v0angle) * r + ox
          const v0z = Math.cos(v0angle) * r + oz
          const v1x = Math.sin(v1angle) * r + ox
          const v1z = Math.cos(v1angle) * r + oz

          return [
            ...Array.from({ length: 8 }, (_, i) => {
              if (i === 0) return null
              const angle = (i * Math.PI * 2) / 8
              return (
                <CuboidCollider
                  key={i}
                  args={[sideHalf, 0.1, 0.02]}
                  position={[
                    Math.sin(angle) * r + ox,
                    0,
                    Math.cos(angle) * r + oz,
                  ]}
                  rotation={[0, angle, 0]}
                />
              )
            }),
            // Entrance walls extending outward from side 0's vertices
            <CuboidCollider
              key="entrance-left"
              args={[0.02, 0.1, wallLength / 2]}
              position={[v0x - 0.075, 0, v0z + wallLength / 2]}
            />,
            <CuboidCollider
              key="entrance-right"
              args={[0.02, 0.1, wallLength / 2]}
              position={[v1x + 0.125, 0, v1z + wallLength / 2]}
            />,
          ]
        })()}
        <mesh
          castShadow
          receiveShadow
          geometry={_nodes.Object_2.geometry}
          position={[0.151, 0, -0.152]}
          rotation={[-Math.PI / 2, 0, -1.564]}
          scale={0.7}>
          <meshStandardMaterial {...materials.initialShadingGroup} />
        </mesh>
      </group>
    </RigidBody>
  )
}

function IglooLantern({ position }: { position: [number, number, number] }) {
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = 0.4 + Math.sin(clock.elapsedTime * 2) * 0.12
    }
  })

  return (
    <group position={position}>
      {/* Base */}
      <mesh castShadow position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.025, 0.03, 0.04, 8]} />
        <meshStandardMaterial color="#2a2218" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Glass body */}
      <mesh castShadow position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.02, 0.025, 0.06, 8]} />
        <meshStandardMaterial
          color="#d4a030"
          transparent
          opacity={0.3}
          roughness={0.2}
        />
      </mesh>
      {/* Top cap */}
      <mesh castShadow position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.008, 0.02, 0.02, 8]} />
        <meshStandardMaterial color="#2a2218" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Flame glow */}
      <mesh position={[0, 0.07, 0]}>
        <sphereGeometry args={[0.01, 6, 6]} />
        <meshStandardMaterial
          color="#ffaa30"
          emissive="#ff8800"
          emissiveIntensity={3}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        color="#ff9940"
        distance={0.8}
        position={[0, 0.1, 0]}
      />
    </group>
  )
}

function SleepingBag({
  position,
  rotation,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
}) {
  const plaidTex = usePlaidTexture([1.5, 3])

  return (
    <group position={position} rotation={rotation} scale={1.2}>
      {/* Outer shell — puffy sleeping bag */}
      <mesh receiveShadow position={[0, 0.04, 0]} scale={[1, 0.59, 1]}>
        <boxGeometry args={[0.22, 0.06, 0.45]} />
        <meshStandardMaterial color="#2c4a2a" roughness={0.9} />
      </mesh>
      {/* Puffy top ridge */}
      <mesh receiveShadow position={[0, 0.06, 0.05]} scale={[1.05, 1, 0.76]}>
        <boxGeometry args={[0.18, 0.02, 0.4]} />
        <meshStandardMaterial map={plaidTex} roughness={0.9} />
      </mesh>
      {/* Pillow end */}
      <mesh
        receiveShadow
        position={[0, 0.05, -0.16]}
        rotation={[0, 0, Math.PI / 2]}
        scale={[1, 0.89, 1.53]}>
        <cylinderGeometry args={[0.04, 0.04, 0.2, 8]} />
        <meshStandardMaterial color="#ada287" roughness={0.95} />
      </mesh>
    </group>
  )
}

function usePlaidTexture(repeat: [number, number]) {
  return useMemo(() => {
    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#823b24'
    ctx.fillRect(0, 0, size, size)
    const stripeW = 16
    ctx.globalAlpha = 0.35
    ctx.fillStyle = '#3a1208'
    for (let i = 0; i < size; i += stripeW * 2) {
      ctx.fillRect(i, 0, stripeW, size)
      ctx.fillRect(0, i, size, stripeW)
    }
    ctx.globalAlpha = 0.15
    ctx.fillStyle = '#c87040'
    for (let i = stripeW; i < size; i += stripeW * 2) {
      ctx.fillRect(i, 0, stripeW, size)
      ctx.fillRect(0, i, size, stripeW)
    }
    ctx.globalAlpha = 1
    const tex = new CanvasTexture(canvas)
    tex.wrapS = RepeatWrapping
    tex.wrapT = RepeatWrapping
    tex.repeat.set(repeat[0], repeat[1])
    return tex
  }, [])
}
