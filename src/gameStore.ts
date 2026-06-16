import { createStore } from 'zustand/vanilla'
import { LEVELS } from './levels'
import { STARTING_LEVEL } from './constants'

interface GameState {
  level: number
  pendingLevel: number
  allowMovement: boolean
  setLevel: (level: number) => void
  setAllowMovement: (allow: boolean) => void
  nextLevel: () => void
  resetGame: () => void
}

const initialState = {
  level: STARTING_LEVEL,
  pendingLevel: STARTING_LEVEL,
  allowMovement: false,
}

export const gameStore = createStore<GameState>((set, get) => ({
  ...initialState,
  nextLevel: () => {
    if (get().pendingLevel !== -1 || get().level >= LEVELS.length) return

    set(() => ({ pendingLevel: get().level + 1, allowMovement: false }))
  },
  setLevel: () => set(() => ({ level: get().pendingLevel, pendingLevel: -1 })),
  setAllowMovement: (allow: boolean) => set(() => ({ allowMovement: allow })),
  resetGame: () => set(() => initialState),
}))
