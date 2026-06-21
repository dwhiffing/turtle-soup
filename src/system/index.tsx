import { useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { createWorld } from 'koota'
import { WorldProvider } from 'koota/react'
import { createContext, use, useMemo, useRef, type ReactNode } from 'react'
import { Vector3 } from 'three'
import { DEBUG_PHYSICS } from '../constants'
import {
  controllerInputSystem,
  isMovementKeyDown,
  setLocomotion,
} from './controller/system'
import { useFootstepSound } from './footsteps'
import { Controllable, PhysicsBody } from './traits'

const FOOTSTEP_INTERVAL = 0.6

export interface LocomotionOptions {
  /** Camera Y position at rest */
  cameraHeight: number
  /** Walking speed */
  speed: number
  /** Bob vertical amplitude in metres */
  bobAmplitude: number
  /** Bob cycles per second */
  bobFrequency: number
}

interface LocomotionContextValue {
  get: () => LocomotionOptions
  set: (opts: LocomotionOptions) => void
}

const LocomotionContext = createContext<LocomotionContextValue | null>(null)

export function useLocomotion() {
  return use(LocomotionContext)
}

/** Drop inside a level to override locomotion settings for that level. */
export function LocomotionConfig(opts: LocomotionOptions) {
  const ctx = use(LocomotionContext)
  if (ctx) ctx.set(opts)
  return null
}

const NestedCheck = createContext(false)
export function RootProviders({ children }: { children: ReactNode }) {
  const world = useMemo(() => createWorld(), [])
  const isNested = use(NestedCheck)
  const footstepCtx = useFootstepSound()
  const stepTimer = useRef(0)
  const actxRef = useRef<AudioContext | null>(null)
  const lastPos = useRef<Vector3 | null>(null)
  const lastSoundFn = useRef<ReturnType<
    NonNullable<typeof footstepCtx>['getSound']
  > | null>(null)
  const bobPhase = useRef(0)
  const bobWeight = useRef(0)
  const locomotionRef = useRef<LocomotionOptions>({
    cameraHeight: 0,
    speed: 0.75,
    bobAmplitude: 0,
    bobFrequency: 0,
  })
  const locomotionCtx = useMemo<LocomotionContextValue>(
    () => ({
      get: () => locomotionRef.current,
      set: (opts) => {
        locomotionRef.current = opts
      },
    }),
    [],
  )

  useFrame((state, delta) => {
    if (isNested) return
    const loco = locomotionRef.current
    setLocomotion(loco)
    controllerInputSystem(world, delta)

    // Camera bob — phase always advances, weight fades in/out so it eases to rest
    const moving = isMovementKeyDown()
    const amplitude = loco.bobAmplitude
    const frequency = loco.bobFrequency
    const baseY = loco.cameraHeight
    bobWeight.current +=
      ((moving ? 1 : 0) - bobWeight.current) * Math.min(1, delta * 8)
    bobPhase.current += delta * frequency * Math.PI * 2
    const cam = state.scene.getObjectByName('playerCamera')
    if (cam) {
      cam.position.y =
        baseY + Math.sin(bobPhase.current) * amplitude * bobWeight.current
    }

    if (!footstepCtx) return
    const soundFn = footstepCtx.getSound()
    if (!soundFn) return

    // Level changed — reset spawn position so no footstep fires on arrival
    if (soundFn !== lastSoundFn.current) {
      lastSoundFn.current = soundFn
      lastPos.current = null
    }

    stepTimer.current -= delta
    if (stepTimer.current > 0) return

    // Timer expired — check if we actually moved since last footstep
    for (const entity of world.query(Controllable)) {
      const phys = entity.get(PhysicsBody)?.api as any
      const t = phys?.current?.translation?.()
      if (!t) break
      if (!lastPos.current) {
        lastPos.current = new Vector3(t.x, t.y, t.z)
        break
      }
      const dx = t.x - lastPos.current.x
      const dz = t.z - lastPos.current.z
      if (isMovementKeyDown() && Math.sqrt(dx * dx + dz * dz) > 0.1) {
        if (!actxRef.current) actxRef.current = new AudioContext()
        soundFn(actxRef.current, footstepCtx.getVariant())
        lastPos.current.set(t.x, t.y, t.z)
      }
      break
    }
    stepTimer.current = FOOTSTEP_INTERVAL
  })

  return (
    <LocomotionContext value={locomotionCtx}>
      <WorldProvider world={world}>
        <NestedCheck value>
          <Physics gravity={[0, -9.81, 0]} debug={DEBUG_PHYSICS}>
            {children}
          </Physics>
        </NestedCheck>
      </WorldProvider>
    </LocomotionContext>
  )
}
