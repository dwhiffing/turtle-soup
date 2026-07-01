import React, { useRef } from 'react'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { MeshReflectorMaterial, useGLTF, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Group, RepeatWrapping } from 'three'
import { Room } from '../entities/room'
import { gameStore } from '../gameStore'
import { SpawnPoint } from '../entities/spawnPoint'
import { woodFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'
import { useWoodTexture } from '../entities/cellar/woodTexture'

export function DockScene() {
  return (
    <Room
      skybox={asset('/island-skybox.webp')}
      skyboxYOffset={1}
      hideWalls
      position={[0, 0, 0]}
      customFloor={<Lake />}>
      <FootstepSound sound={woodFootstep} />
      <LocomotionConfig
        speed={0.6}
        bobAmplitude={0.01}
        bobFrequency={1}
        cameraHeight={0.19}
        stepOffset={150}
      />

      <SpawnPoint
        position={[-0.48, 0.18, -0.28]}
        rotation={[0, Math.PI / 3, 0]}
      />

      {/* Heavy fog — grey overcast */}
      <ambientLight color="#8a9490" intensity={2} />
      <ambientLight color="#606870" intensity={1} />
      {/* Soft diffuse overhead light, no hard shadows */}
      <directionalLight
        color="#c0c8c0"
        intensity={7}
        position={[0, 5, 3]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={10}
        shadow-bias={-0.005}
        shadow-radius={9}
      />

      {/* Dock — player stands on this */}
      <Dock position={[0, 0, -0.4]} />

      {/* Rowboat moored alongside dock, port side */}
      <FloatingBoat position={[-1.72, 0.02, -0.64]} rotation={[0, -0.09, 0]}>
        <Rowboat scale={[0.8, 1, 1]} position={[3.53, 0.03, -0.32]} />
        <Paddle position={[3.49, 0.24, 0.19]} rotation={[-1.63, -0.0, 1.71]} />
        <Paddle position={[3.65, 0.21, -0.15]} rotation={[-0.7, 0.2, -1.2]} />
      </FloatingBoat>
    </Room>
  )
}

// Still foggy water
function Lake() {
  const normalMap = useTexture(asset('/waternormals.webp'))
  normalMap.wrapS = normalMap.wrapT = RepeatWrapping
  normalMap.repeat.set(20, 20)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.02
    normalMap.offset.set(t, t * 0.7)
  })

  return (
    <>
      <CuboidCollider args={[15, 0.01, 15]} position={[0, -0.02, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[120, 120]} />
        <MeshReflectorMaterial
          mirror={0.9}
          mixStrength={3}
          resolution={512}
          normalMap={normalMap}
          normalScale={[0.6, 0.6] as any}
          color="#677084"
          roughness={0.08}
          metalness={0.3}
        />
      </mesh>
    </>
  )
}

// Weathered wooden dock — planks running left-right
function Dock({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
}) {
  const plankColor = '#7a6a50'
  const plankColorDark = '#564532'
  const beamColor = '#4a3c2c'
  const metalColor = '#3a3830'
  const woodTex = useWoodTexture(0.1, 1, Math.PI / 2)

  // Plank positions along Z axis (dock surface)
  const plankCount = 10
  const dockW = 2.6
  const dockD = 2.2
  const plankH = 0.04
  const plankThick = 0.035
  const gap = dockD / plankCount

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position}>
        {/* Walkable collider for dock surface */}
        <CuboidCollider
          args={[dockW / 2, plankH / 2, dockD / 2]}
          position={[0, plankH / 2, 0]}
        />

        {/* Invisible boundary walls */}
        <CuboidCollider
          args={[dockW / 2, 1, 0.05]}
          position={[0, 1, -dockD / 2]}
          onCollisionEnter={() => gameStore.getState().goToLevel(1)}
        />
        <CuboidCollider
          args={[dockW / 2, 1, 0.05]}
          position={[0, 1, dockD / 2]}
          onCollisionEnter={() => gameStore.getState().goToLevel(1)}
        />
        <CuboidCollider
          args={[0.05, 1, dockD / 2]}
          position={[-dockW / 2, 1, 0]}
          onCollisionEnter={() => gameStore.getState().goToLevel(1)}
        />
        <CuboidCollider
          args={[0.05, 1, dockD / 2]}
          position={[dockW / 2, 1, 0]}
          onCollisionEnter={() => gameStore.getState().goToLevel(1)}
        />

        {/* Support beams underneath — cross members */}
        {[-dockW * 0.35, 0, dockW * 0.35].map((x, i) => (
          <mesh key={i} position={[x, -0.04, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.06, dockD + 0.1]} />
            <meshStandardMaterial
              color={metalColor}
              roughness={0.8}
              metalness={0.5}
            />
          </mesh>
        ))}
        {/* Front/back edge beams */}
        {[-dockD / 2 + 0.05, dockD / 2 - 0.05].map((z, i) => (
          <mesh key={i} position={[0, -0.04, z]} castShadow receiveShadow>
            <boxGeometry args={[dockW + 0.1, 0.055, 0.055]} />
            <meshStandardMaterial
              color={metalColor}
              roughness={0.8}
              metalness={0.5}
            />
          </mesh>
        ))}

        {/* Deck planks */}
        {Array.from({ length: plankCount }, (_, i) => {
          const z = -dockD / 2 + gap * i + gap / 2
          const c = i % 2 === 0 ? plankColor : plankColorDark
          const warp = Math.sin(i * 2.3) * 0.005
          return (
            <mesh
              key={i}
              position={[0, plankH / 2 + warp, z]}
              castShadow
              receiveShadow>
              <boxGeometry args={[dockW, plankThick, gap * 0.94]} />
              <meshStandardMaterial
                color={c}
                roughness={0.95}
                metalness={0}
                {...woodTex}
              />
            </mesh>
          )
        })}

        {/* Shadow on water under dock */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <planeGeometry args={[dockW - 0.1, dockD - 0.1]} />
          <meshBasicMaterial
            color="#000000"
            opacity={0.45}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Mooring pole */}
        <mesh position={[-dockW / 2 + 0.08, 0.35, -dockD / 2 + 0.1]} castShadow>
          <cylinderGeometry args={[0.022, 0.028, 0.75, 6]} />
          <meshStandardMaterial color={beamColor} roughness={1} />
        </mesh>
      </group>
    </RigidBody>
  )
}

function Rowboat({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = [1, 1, 1] as [number, number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number]
}) {
  const { nodes, materials } = useGLTF(asset('/boat.glb'))
  const _nodes = nodes as any
  return (
    <group position={position} rotation={rotation} scale={scale} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.25}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={_nodes.Boat_Material001_0.geometry}
            material={materials['Material.001']}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={_nodes.Boat_Material002_0.geometry}
            material={materials['Material.002']}
          />
        </group>
      </group>
    </group>
  )
}

function Paddle({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Shaft */}
      <mesh castShadow>
        <cylinderGeometry args={[0.008, 0.01, 0.7, 6]} />
        <meshStandardMaterial color="#6d4920" roughness={1} />
      </mesh>
      {/* Blade */}
      <mesh position={[0, -0.38, 0]} castShadow>
        <boxGeometry args={[0.07, 0.12, 0.012]} />
        <meshStandardMaterial color="#583b19" roughness={0.95} />
      </mesh>
    </group>
  )
}

function FloatingBoat({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  children,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  children?: React.ReactNode
}) {
  const groupRef = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.012
    groupRef.current.rotation.x = rotation[0] + Math.sin(t * 0.6) * 0.015
    groupRef.current.rotation.z = rotation[2] + Math.cos(t * 0.5) * 0.01
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {children}
    </group>
  )
}
