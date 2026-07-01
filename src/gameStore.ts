import { createStore } from 'zustand/vanilla'
import { LEVELS } from './levels'
import { STARTING_LEVEL } from './constants'

interface GameState {
  level: number
  pendingLevel: number
  allowMovement: boolean
  spawnPosition: [number, number, number]
  spawnRotationY: number
  elevatorFloor: number | null
  setElevatorFloor: (floor: number) => void
  setLevel: (level: number) => void
  setAllowMovement: (allow: boolean) => void
  setSpawnPosition: (pos: [number, number, number]) => void
  setSpawnRotationY: (rotY: number) => void
  nextLevel: () => void
  goToLevel: (level: number) => void
  resetGame: () => void
}

const initialState = {
  level: STARTING_LEVEL,
  pendingLevel: STARTING_LEVEL,
  allowMovement: false,
  spawnPosition: [0, 0.1, 0] as [number, number, number],
  spawnRotationY: 0,
  elevatorFloor: null as number | null,
}

export const gameStore = createStore<GameState>((set, get) => ({
  ...initialState,
  nextLevel: () => {
    if (get().pendingLevel !== -1 || get().level >= LEVELS.length) return

    set(() => ({ pendingLevel: get().level + 1, allowMovement: false }))
  },
  setLevel: () => set(() => ({ level: get().pendingLevel, pendingLevel: -1 })),
  goToLevel: (level: number) => {
    // if (get().pendingLevel !== -1) return
    set(() => ({ pendingLevel: level, allowMovement: false }))
  },
  setElevatorFloor: (floor: number) => set(() => ({ elevatorFloor: floor })),
  setAllowMovement: (allow: boolean) => set(() => ({ allowMovement: allow })),
  setSpawnPosition: (pos: [number, number, number]) =>
    set(() => ({ spawnPosition: pos })),
  setSpawnRotationY: (rotY: number) => set(() => ({ spawnRotationY: rotY })),
  resetGame: () => set(() => initialState),
}))
