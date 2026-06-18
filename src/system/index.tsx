import { useFrame } from '@react-three/fiber'
import { createWorld } from 'koota'
import { WorldProvider } from 'koota/react'
import { createContext, use, useMemo, type ReactNode } from 'react'
import { controllerInputSystem } from './controller/system'
import { Physics } from '@react-three/rapier'
import { DEBUG_PHYSICS } from '../constants'

const NestedCheck = createContext(false)
export function RootProviders({ children }: { children: ReactNode }) {
  const world = useMemo(() => createWorld(), [])
  const isNested = use(NestedCheck)

  useFrame((_, delta) => {
    if (isNested) return

    controllerInputSystem(world, delta)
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
