import { useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { createWorld } from 'koota'
import { WorldProvider } from 'koota/react'
import { createContext, use, useMemo, useRef, type ReactNode } from 'react'
import { DEBUG_PHYSICS } from '../constants'
import {
  controllerInputSystem,
  isMovementKeyDown,
  setLocomotion,
} from './controller/system'
import { useFootstepSound } from './footsteps'
import {
  LocomotionContext,
  LocomotionContextValue,
  LocomotionOptions,
} from './locomotion'

const NestedCheck = createContext(false)
export function RootProviders({ children }: { children: ReactNode }) {
  const world = useMemo(() => createWorld(), [])
  const isNested = use(NestedCheck)
  const footstepCtx = useFootstepSound()
  const actxRef = useRef<AudioContext | null>(null)
  const lastSoundFn = useRef<ReturnType<
    NonNullable<typeof footstepCtx>['getSound']
  > | null>(null)
  const bobPhase = useRef(0)
  const lastStepPhase = useRef(-1)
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

    // Level changed — reset so no footstep fires on arrival
    if (soundFn !== lastSoundFn.current) {
      lastSoundFn.current = soundFn
      lastStepPhase.current = -1
    }

    // Footstep fires when bob phase crosses the trigger point before bottom-out.
    // Bottom-out is at phase = 3π/2 (sin = -1). stepOffset (ms) shifts the
    // trigger earlier in the cycle.
    if (moving && frequency > 0) {
      const offsetRad =
        ((loco.stepOffset ?? 150) / 1000) * frequency * Math.PI * 2
      const triggerPhase = 1.5 * Math.PI - offsetRad
      // Normalize current phase to [0, 2π)
      const fullCycle = Math.PI * 2
      const curr = ((bobPhase.current % fullCycle) + fullCycle) % fullCycle
      const currCycle = Math.floor(bobPhase.current / fullCycle)
      // Fire once per cycle when we cross the trigger point
      if (curr >= triggerPhase && lastStepPhase.current < currCycle) {
        lastStepPhase.current = currCycle
        if (!actxRef.current) actxRef.current = new AudioContext()
        soundFn(actxRef.current, footstepCtx.getVariant())
      }
    }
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
