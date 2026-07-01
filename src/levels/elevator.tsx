import React, { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  BoxGeometry,
  CanvasTexture,
  Group,
  Mesh,
  Raycaster,
  RepeatWrapping,
  Vector2,
  Vector3,
} from 'three'
import { CuboidCollider } from '@react-three/rapier'
import { Text, useTexture } from '@react-three/drei'
import { asset } from '../constants'
import { Room } from '../entities/room'
import { LEVELS, PREVIEW_IMAGES } from './index'
import { SpawnPoint } from '../entities/spawnPoint'
import { LocomotionConfig } from '../system/locomotion'
import { gameStore } from '../gameStore'
import { carpetFootstep, FootstepSound } from '../system/footsteps'
import { startAmbientForFloor, stopAmbientSound } from './ambientSound'
import { useWoodTexture, useWoodTexture2 } from '../entities/cellar/woodTexture'
import Light from '../entities/light'

type ElevatorState = 'idle' | 'closing' | 'waiting' | 'shaking' | 'arrived'

export function Elevator() {
  const floorTexture = useOrientalRugTexture()
  const woodTex = useWoodTexture2(0.8, 0.8)

  const savedFloor = gameStore.getState().elevatorFloor ?? 1
  const stateRef = useRef<ElevatorState>('arrived')
  const selectedFloor = useRef<number | null>(savedFloor)
  const pendingFloor = useRef<number | null>(null)
  const timerRef = useRef(0)
  const doorOpen = useRef(true)
  const [doorOpenState, setDoorOpenState] = React.useState(true)
  const previewIndex = useRef<number>(savedFloor - 1)
  const { camera } = useThree()
  const shakeOffset = useMemo(() => new Vector3(), [])
  const elevatorAudio = useRef<HTMLAudioElement | null>(null)

  const playElevatorSound = React.useCallback(() => {
    if (elevatorAudio.current) {
      elevatorAudio.current.currentTime = 0
    } else {
      elevatorAudio.current = new Audio(asset('/ambience/elevator.mp3'))
      elevatorAudio.current.volume = 0.85
    }
    elevatorAudio.current.play().catch(() => {})
  }, [])

  // Reset pendingLevel on mount to prevent stuck state
  React.useEffect(() => {
    // Reset stuck pendingLevel after a delay to avoid racing with the Fade
    const timeout = setTimeout(() => {
      const state = gameStore.getState()
      if (state.pendingLevel !== -1 && state.level === state.pendingLevel) {
        state.setLevel(state.pendingLevel)
      }
    }, 2000)
    if (savedFloor != null) {
      startAmbientForFloor(savedFloor)
    }
    return () => clearTimeout(timeout)
  }, [])

  const handleSelectFloor = React.useCallback((floor: number) => {
    if (
      stateRef.current === 'closing' ||
      stateRef.current === 'waiting' ||
      stateRef.current === 'shaking'
    )
      return

    if (stateRef.current === 'arrived') {
      // Close door first, then shake
      pendingFloor.current = floor
      stateRef.current = 'closing'
      doorOpen.current = false
      setDoorOpenState(false)
      stopAmbientSound()
      setTimeout(() => {
        playElevatorSound()
      }, 150)
      timerRef.current = 0
      return
    }

    // idle state — set preview immediately since doors are already closed
    selectedFloor.current = floor
    previewIndex.current = floor - 1
    stateRef.current = 'shaking'
    playElevatorSound()
    timerRef.current = 0
  }, [])

  useFrame((_, delta) => {
    const state = stateRef.current

    if (state === 'closing') {
      timerRef.current += delta * 1000
      if (timerRef.current > 1300) {
        // Wait for door to close (~800ms) then pause 500ms
        selectedFloor.current = pendingFloor.current
        previewIndex.current = pendingFloor.current! - 1
        pendingFloor.current = null
        stateRef.current = 'shaking'
        timerRef.current = 0
      }
    } else if (state === 'shaking') {
      timerRef.current += delta * 1000
      // Camera shake
      const intensity = 0.0025
      shakeOffset.set(
        (Math.random() - 0.5) * 2 * intensity,
        (Math.random() - 0.5) * 2 * intensity,
        (Math.random() - 0.5) * 2 * intensity,
      )
      camera.position.add(shakeOffset)

      if (timerRef.current > 3000) {
        stateRef.current = 'arrived'
        doorOpen.current = true
        setDoorOpenState(true)
        if (selectedFloor.current != null) {
          startAmbientForFloor(selectedFloor.current)
        }
        if (selectedFloor.current != null) {
          gameStore.getState().setElevatorFloor(selectedFloor.current)
        }
        timerRef.current = 0
      }
    }
  })

  return (
    <Room
      position={[0, 0, 0]}
      roomSize={1.5}
      hideSouthWall
      wallTexture={woodTex.map}
      wallNormalMap={woodTex.normalMap}
      customFloor={
        <>
          <CuboidCollider args={[1.2, 0.01, 1.2]} position={[0, 0, 0]} />

          <mesh receiveShadow position={[0, 0, 0]}>
            <boxGeometry args={[1.5, 0.02, 1.5]} />
            <meshStandardMaterial
              color="#495260"
              roughness={0.9}
              metalness={0.3}
            />
          </mesh>
          <mesh receiveShadow position={[0, 0.012, 0]}>
            <boxGeometry args={[0.96, 0.01, 0.96]} />
            <meshStandardMaterial map={floorTexture} roughness={0.9} />
          </mesh>
        </>
      }>
      <Light
        position={[0, 1.4, 0]}
        intensity={3}
        distance={1.5}
        color="#9d855e"
      />
      <FootstepSound sound={carpetFootstep} />
      <SpawnPoint position={[0, 0.1, 0.16]} rotation={[0, Math.PI, 0]} />
      <LocomotionConfig
        speed={0.6}
        bobAmplitude={0.012}
        bobFrequency={1.3}
        cameraHeight={0.18}
        stepOffset={150}
      />
      <ambientLight color="#9d855e" intensity={1} />
      <pointLight
        castShadow
        color="#ffd080"
        distance={2}
        intensity={1}
        position={[0, 1.06, -0.6]}
        shadow-bias={-0.001}
        shadow-camera-near={0.01}
        shadow-mapSize={[2048, 2048]}
      />
      <WallSconce
        position={[-0.71, 0.9, -0.0]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <WallSconce
        position={[0.71, 0.9, -0.0]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      <WoodPaneling />
      <ElevatorCeiling />
      {/* South wall segments on either side of door opening */}
      <SouthWallSegment
        position={[-0.57, 0.75, -0.73]}
        xOffset={-0.57}
        width={0.36}
        woodTex={woodTex}
      />
      <SouthWallSegment
        position={[0.57, 0.75, -0.73]}
        xOffset={0.57}
        width={0.36}
        woodTex={woodTex}
      />
      {/* Panel above door opening */}
      <SouthWallSegment
        position={[0, 1.225, -0.73]}
        xOffset={0}
        yOffset={0.475}
        width={0.78}
        height={0.55}
        woodTex={woodTex}
      />
      <React.Suspense fallback={null}>
        <FloorPreview
          index={previewIndex.current}
          doorOpen={doorOpen}
          stateRef={stateRef}
        />
      </React.Suspense>
      <ElevatorDoor position={[0, 0, -0.71]} open={doorOpenState} />
      {doorOpenState && selectedFloor.current != null && (
        <CuboidCollider
          sensor
          args={[0.3, 0.5, 0.1]}
          position={[0, 0.5, -0.75]}
          onIntersectionEnter={() => {
            const floor = selectedFloor.current
            if (floor != null) {
              gameStore.getState().goToLevel(floor + 1)
            }
          }}
        />
      )}
      <ControlPanel
        position={[0.54, 0.65, -0.71]}
        rotation={[0, 0.03490658503988681, 0]}
        onSelectFloor={handleSelectFloor}
        selectedFloorRef={selectedFloor}
        pendingFloorRef={pendingFloor}
        elevatorStateRef={stateRef}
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
      {/* Lamp shade housing */}
      <mesh position={[0, 0.05, 0.15]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.18, 10, 1, true]} />
        <meshStandardMaterial color="#e3dccb" roughness={0.7} side={2} />
      </mesh>
      {/* Lamp shade cap */}
      <mesh position={[0, 0.14, 0.15]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.01, 10]} />
        <meshStandardMaterial color="#110e06" roughness={0.7} />
      </mesh>

      <pointLight
        castShadow
        color="#ffbd07"
        distance={1.5}
        intensity={0.5}
        position={[0, 0, 0.15]}
        shadow-bias={-0.01}
        shadow-camera-near={0.01}
        shadow-mapSize={[2048, 2048]}
      />
    </group>
  )
}

function ElevatorDoor({
  position,
  open = false,
}: {
  position: [number, number, number]
  open?: boolean
}) {
  const woodTex = useWoodTexture(0.05, 0.5, Math.PI / 2)
  const leftRef = useRef<Group>(null)
  const rightRef = useRef<Group>(null)
  const openAmount = useRef(0)

  const progress = useRef(0)

  useFrame((_, delta) => {
    const target = open ? 1 : 0
    const speed = 1
    if (target > progress.current) {
      progress.current = Math.min(progress.current + delta * speed, 1)
    } else {
      progress.current = Math.max(progress.current - delta * speed, 0)
    }
    const t = progress.current
    const eased = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)
    openAmount.current = eased * 0.98 + 0.02
    const offset = openAmount.current * 0.55
    if (leftRef.current) leftRef.current.position.x = -offset
    if (rightRef.current) rightRef.current.position.x = offset
  })

  return (
    <group position={position} scale={[0.8, 1, 1]}>
      {/* Door surround frame - top */}
      <mesh position={[0, 0.93, -0.005]} castShadow receiveShadow>
        <boxGeometry args={[0.935, 0.04, 0.04]} />
        <meshStandardMaterial
          color="#9a6828"
          map={woodTex.map}
          normalMap={woodTex.normalMap}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* Left door panel */}
      <group ref={leftRef}>
        <DoorPanel position={[-0.24, 0.475, -0.065]} />
      </group>
      {/* Right door panel */}
      <group ref={rightRef}>
        <DoorPanel position={[0.24, 0.475, -0.065]} />
      </group>

      {/* Floor indicator above door */}
      <mesh position={[0, 1.06, 0.03]}>
        <boxGeometry args={[0.22, 0.1, 0.015]} />
        <meshStandardMaterial color="#1a1008" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.06, 0.04]}>
        <boxGeometry args={[0.16, 0.06, 0.005]} />
        <meshStandardMaterial
          color="#ff8800"
          emissive="#201d1a"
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
        <boxGeometry args={[0.49, 0.95, 0.05]} />
        <meshStandardMaterial color="#5e6164" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  )
}

function WoodPaneling() {
  // Tall wood paneling on all 4 walls with raised molding details
  const woodTex = useWoodTexture(0.05, 1)
  const woodTex2 = useWoodTexture(0.05, 1, Math.PI / 2)
  const walls = [
    {
      position: [0, 0.75, 0.72] as [number, number, number],
      rotation: [0, Math.PI, 0] as [number, number, number],
      width: 1.5,
    },
    {
      position: [0, 0.75, -0.72] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      width: 1.5,
      isDoorWall: true,
    },
    {
      position: [-0.72, 0.75, 0] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
      width: 1.5,
    },
    {
      position: [0.72, 0.75, 0] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number],
      width: 1.5,
    },
  ]

  return (
    <>
      {walls.map((w, i) => (
        <group key={i} position={w.position} rotation={w.rotation}>
          {/* Dado rail (chair rail) */}
          {w.isDoorWall ? (
            <>
              <mesh position={[-0.57, -0.38, 0.006]} receiveShadow>
                <boxGeometry args={[0.36, 0.04, 0.04]} />
                <meshStandardMaterial
                  color="#9a6828"
                  map={woodTex2.map}
                  normalMap={woodTex2.normalMap}
                  roughness={0.4}
                  metalness={0.05}
                />
              </mesh>
              <mesh position={[0.57, -0.38, 0.006]} receiveShadow>
                <boxGeometry args={[0.36, 0.04, 0.04]} />
                <meshStandardMaterial
                  color="#9a6828"
                  map={woodTex2.map}
                  normalMap={woodTex2.normalMap}
                  roughness={0.4}
                  metalness={0.05}
                />
              </mesh>
            </>
          ) : (
            <mesh position={[0, -0.38, 0.006]} receiveShadow>
              <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
              <meshStandardMaterial
                color="#9a6828"
                map={woodTex2.map}
                normalMap={woodTex2.normalMap}
                roughness={0.4}
                metalness={0.05}
              />
            </mesh>
          )}
          {/* Baseboard */}
          {w.isDoorWall ? (
            <>
              <mesh position={[-0.57, -0.73, 0.006]} receiveShadow>
                <boxGeometry args={[0.36, 0.04, 0.04]} />
                <meshStandardMaterial
                  color="#9a6828"
                  map={woodTex2.map}
                  normalMap={woodTex2.normalMap}
                  roughness={0.4}
                  metalness={0.05}
                />
              </mesh>
              <mesh position={[0.57, -0.73, 0.006]} receiveShadow>
                <boxGeometry args={[0.36, 0.04, 0.04]} />
                <meshStandardMaterial
                  color="#9a6828"
                  map={woodTex2.map}
                  normalMap={woodTex2.normalMap}
                  roughness={0.4}
                  metalness={0.05}
                />
              </mesh>
            </>
          ) : (
            <mesh position={[0, -0.73, 0.006]} receiveShadow>
              <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
              <meshStandardMaterial
                color="#9a6828"
                map={woodTex2.map}
                normalMap={woodTex2.normalMap}
                roughness={0.4}
                metalness={0.05}
              />
            </mesh>
          )}
          {/* Upper cornice molding */}
          <mesh position={[0, 0.73, 0.02]} receiveShadow>
            <boxGeometry args={[w.width - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color="#9a6828"
              map={woodTex2.map}
              normalMap={woodTex2.normalMap}
              roughness={0.4}
              metalness={0.05}
            />
          </mesh>
          {/* Panel divider vertical rails */}
          {(w.isDoorWall ? [-0.7, -0.39, 0.39, 0.7] : [-0.7, 0, 0.7]).map(
            (x, j) => (
              <mesh key={j} position={[x, 0, 0.015]} receiveShadow>
                <boxGeometry args={[0.03, 1.44, 0.025]} />
                <meshStandardMaterial
                  color="#9a6828"
                  map={woodTex.map}
                  normalMap={woodTex.normalMap}
                  roughness={0.4}
                />
              </mesh>
            ),
          )}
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
        <boxGeometry args={[1.5, 0.04, 1.5]} />
        <meshStandardMaterial color="#321f0a" roughness={0.9} />
      </mesh>
    </group>
  )
}

function ControlPanel({
  position,
  rotation,
  onSelectFloor,
  selectedFloorRef,
  pendingFloorRef,
  elevatorStateRef,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  onSelectFloor?: (floor: number) => void
  selectedFloorRef?: React.RefObject<number | null>
  pendingFloorRef?: React.RefObject<number | null>
  elevatorStateRef?: React.RefObject<ElevatorState>
}) {
  const buttonCount = LEVELS.length - 1
  const rows = Math.ceil(buttonCount / 2)
  const colSpacing = 0.07
  const rowSpacing = 0.055
  const buttonsHeight = (rows - 1) * rowSpacing
  const totalHeight = buttonsHeight + 0.02
  const panelHeight = totalHeight + 0.08
  const buttonsTop = totalHeight / 2 - 0.01

  const { camera } = useThree()
  const buttonRefs = useRef<(Mesh | null)[]>(
    new Array(LEVELS.length - 1).fill(null),
  )
  const textRefs = useRef<(Mesh | null)[]>(
    new Array(LEVELS.length - 1).fill(null),
  )
  const hoveredIndex = useRef<number | null>(null)
  const raycaster = useMemo(() => new Raycaster(), [])
  const center = useMemo(() => new Vector2(0, 0), [])
  const panelWorldPos = useMemo(() => new Vector3(), [])
  const groupRef = useRef<Group>(null)

  const lockedRef = useRef(false)

  useFrame(() => {
    const elevatorState = elevatorStateRef?.current
    const selectedFloor = selectedFloorRef?.current
    const pendingFloor = pendingFloorRef?.current
    const locked =
      elevatorState === 'shaking' ||
      elevatorState === 'closing' ||
      elevatorState === 'waiting'
    lockedRef.current = locked
    const selectedIndex =
      selectedFloor != null ? buttonCount - selectedFloor : null
    const pendingIndex =
      pendingFloor != null ? buttonCount - pendingFloor : null

    if (groupRef.current) {
      groupRef.current.getWorldPosition(panelWorldPos)
    }
    const dist = camera.position.distanceTo(panelWorldPos)

    let newHovered: number | null = null
    if (!locked && dist <= 2) {
      raycaster.setFromCamera(center, camera)
      const buttons = buttonRefs.current.filter(Boolean) as Mesh[]
      const intersects = raycaster.intersectObjects(buttons)
      if (intersects.length > 0) {
        newHovered = buttonRefs.current.indexOf(intersects[0].object as Mesh)
      }
    }
    hoveredIndex.current = newHovered

    // Update button materials
    for (let i = 0; i < buttonRefs.current.length; i++) {
      const mesh = buttonRefs.current[i]
      if (!mesh) continue
      const mat = mesh.material as import('three').MeshStandardMaterial
      const isHovered = hoveredIndex.current === i
      const isSelected = selectedIndex === i
      const isActive = elevatorState === 'arrived' && isSelected
      const isShaking = elevatorState === 'shaking' && isSelected
      const isPending =
        (elevatorState === 'closing' || elevatorState === 'waiting') &&
        pendingIndex === i
      const lit = isHovered || isActive || isShaking || isPending
      mat.color.set(lit ? '#aa8820' : '#666666')
      mat.emissive.set(lit ? '#886610' : '#000000')
      mat.emissiveIntensity = lit ? (isActive ? 3 : 0.4) : 0
      // Push button in when active
      const pressedZ = isPending || isSelected ? -0.008 : 0
      mesh.position.z = pressedZ
      const textMesh = textRefs.current[i]
      if (textMesh) {
        textMesh.position.z = 0.016 + pressedZ
        const textMat =
          textMesh.material as import('three').MeshStandardMaterial
        textMat.color.set(lit ? '#1a0e04' : '#c8b070')
      }
    }
  })

  React.useEffect(() => {
    const onPointerDown = () => {
      if (lockedRef.current) return
      if (hoveredIndex.current !== null) {
        const floor = buttonCount - hoveredIndex.current
        const selectedFloor = selectedFloorRef?.current
        if (selectedFloor === floor) return
        new Audio(asset('/ambience/elevator-button.mp3')).play().catch(() => {})
        onSelectFloor?.(floor)
      }
    }
    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [onSelectFloor, buttonCount])

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Panel body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.18, panelHeight, 0.04]} />
        <meshStandardMaterial color="#2a1a08" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Gold border frame */}
      <mesh position={[0, 0, 0.021]}>
        <boxGeometry args={[0.19, panelHeight + 0.005, 0.005]} />
        <meshStandardMaterial color="#9a7820" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.023]}>
        <boxGeometry args={[0.16, panelHeight - 0.02, 0.005]} />
        <meshStandardMaterial color="#1a0e04" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Floor buttons - 2 columns */}
      {Array.from({ length: buttonCount }, (_, i) => {
        const ri = buttonCount - 1 - i
        const row = Math.floor(ri / 2)
        const col = ri % 2
        const x = col === 0 ? -colSpacing / 2 : colSpacing / 2
        const y = -buttonsTop + row * rowSpacing
        return (
          <group key={i} position={[x, y, 0.025]}>
            <Text
              ref={(el: Mesh | null) => {
                textRefs.current[i] = el
              }}
              position={[0, 0, 0.016]}
              fontSize={0.02}
              color="#c8b070"
              anchorX="center"
              anchorY="middle"
              fontWeight="bold">
              {String(buttonCount - i)}
            </Text>
            <mesh
              castShadow
              ref={(el) => {
                buttonRefs.current[i] = el
              }}>
              <boxGeometry args={[0.03, 0.03, 0.03]} />
              <meshStandardMaterial roughness={0.5} metalness={0.5} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function SouthWallSegment({
  position,
  xOffset,
  yOffset = 0,
  width = 0.82,
  height = 1.5,
  woodTex,
}: {
  position: [number, number, number]
  xOffset: number
  yOffset?: number
  width?: number
  height?: number
  woodTex: { map: import('three').Texture; normalMap: import('three').Texture }
}) {
  const geometry = useMemo(() => {
    const geo = new BoxGeometry(width, height, 0.04)
    const uv = geo.attributes.uv
    const pos = geo.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)

      // Match Room's getBoxGeometry UV layout with scale=2
      if (i < 8) uv.setXY(i, z / 2, y / 2)
      else if (i < 16) uv.setXY(i, x / 2, z / 2)
      else uv.setXY(i, (x + xOffset) / 2, (y + yOffset) / 2)
    }
    uv.needsUpdate = true
    geo.computeVertexNormals()
    return geo
  }, [xOffset, yOffset, width, height])

  return (
    <mesh position={position} castShadow receiveShadow>
      <primitive object={geometry} />
      <meshStandardMaterial
        map={woodTex.map}
        normalMap={woodTex.normalMap}
        roughness={0.4}
        metalness={0.05}
      />
    </mesh>
  )
}

function FloorPreview({
  index,
  doorOpen,
  stateRef,
}: {
  index: number
  doorOpen: React.RefObject<boolean>
  stateRef: React.RefObject<ElevatorState>
}) {
  const textures = useTexture(
    PREVIEW_IMAGES.map((img) => asset(`/previews/${img}`)),
  )
  const matRef = useRef<import('three').MeshStandardMaterial>(null)

  useFrame(() => {
    if (!matRef.current) return
    const state = stateRef.current
    const showImage = doorOpen.current || state === 'closing'
    if (showImage) {
      matRef.current.map = textures[index]
      matRef.current.color.set('#cccccc')
    } else {
      matRef.current.map = null
      matRef.current.color.set('#000000')
    }
    matRef.current.needsUpdate = true
  })

  return (
    <mesh position={[0, 0.4, -1.6]}>
      <planeGeometry args={[2.7, 2.2]} />
      <meshStandardMaterial
        ref={matRef}
        side={2}
        color="#000000"
        roughness={1}
        metalness={0}
      />
    </mesh>
  )
}

function useOrientalRugTexture() {
  return useMemo(() => {
    const w = 512
    const h = 512
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!

    // Deep red base
    ctx.fillStyle = '#5b1609'
    ctx.fillRect(0, 0, w, h)

    // Gold border
    ctx.strokeStyle = '#9c700f'
    const s = 20
    ctx.lineWidth = s
    ctx.strokeRect(s, s, w - 2 * s, h - 2 * s)
    ctx.lineWidth = 5
    ctx.strokeRect(40, 40, w - 80, h - 80)

    // Diamond pattern
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const cx = 98 + col * 79
        const cy = 98 + row * 79
        ctx.strokeStyle = '#9c700f'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(cx, cy - 28)
        ctx.lineTo(cx + 28, cy)
        ctx.lineTo(cx, cy + 28)
        ctx.lineTo(cx - 28, cy)
        ctx.closePath()
        ctx.stroke()
        // Center dot
        ctx.fillStyle = '#9c700f'
        ctx.beginPath()
        ctx.arc(cx, cy, 6, 0, Math.PI * 2)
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
