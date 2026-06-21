import { useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { createWorld } from 'koota'
import { WorldProvider } from 'koota/react'
import { createContext, use, useMemo, useRef, type ReactNode } from 'react'
import { Vector3 } from 'three'
import { DEBUG_PHYSICS } from '../constants'
import { controllerInputSystem, isMovementKeyDown } from './controller/system'
import { useFootstepSound } from './footsteps'
import { Controllable, PhysicsBody } from './traits'

const FOOTSTEP_INTERVAL = 0.6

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

  useFrame((_, delta) => {
    if (isNested) return
    controllerInputSystem(world, delta)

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
    <WorldProvider world={world}>
      <NestedCheck value>
        <Physics gravity={[0, -9.81, 0]} debug={DEBUG_PHYSICS}>
          {children}
        </Physics>
      </NestedCheck>
    </WorldProvider>
  )
}
