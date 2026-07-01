import { createContext, use, useEffect, useRef, type ReactNode } from 'react'
import { asset } from '../constants'

export type FootstepSoundFn = (actx: AudioContext, variant: number) => void

/**
 * Creates a FootstepSoundFn from an audio clip with explicit per-step timestamps.
 *
 * @param url - Path to the audio file (e.g. "/walk-dirt.mp3")
 * @param steps - Array of [start, end] times in seconds for each step
 * @param gain - Optional volume multiplier (default 1)
 */
export function makeClipFootstep(
  url: string,
  steps: [number, number][],
  gain = 1,
): FootstepSoundFn {
  let buffer: AudioBuffer | null = null
  let loadingFor: AudioContext | null = null
  let stepIndex = 0

  return (actx: AudioContext, _variant: number) => {
    const play = (buf: AudioBuffer) => {
      const [start, end] = steps[stepIndex]
      stepIndex = (stepIndex + 1) % steps.length

      const src = actx.createBufferSource()
      src.buffer = buf
      const g = actx.createGain()
      g.gain.value = gain * 0.75
      src.connect(g).connect(actx.destination)
      src.start(0, start, end - start)
    }

    if (buffer) {
      play(buffer)
      return
    }

    // Load once per AudioContext instance
    if (loadingFor !== actx) {
      loadingFor = actx
      fetch(url)
        .then((r) => r.arrayBuffer())
        .then((ab) => actx.decodeAudioData(ab))
        .then((buf) => {
          buffer = buf
          play(buf)
        })
    }
  }
}

interface FootstepContextValue {
  setSound: (fn: FootstepSoundFn | null) => void
  getSound: () => FootstepSoundFn | null
  getVariant: () => number
}

const FootstepContext = createContext<FootstepContextValue | null>(null)

export function FootstepProvider({ children }: { children: ReactNode }) {
  const soundRef = useRef<FootstepSoundFn | null>(null)
  const variantRef = useRef(0) // 0-4

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const n = parseInt(e.key)
      if (n >= 1 && n <= 5) variantRef.current = n - 1
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const value: FootstepContextValue = {
    setSound: (fn) => {
      soundRef.current = fn
    },
    getSound: () => soundRef.current,
    getVariant: () => variantRef.current,
  }
  return <FootstepContext value={value}>{children}</FootstepContext>
}

export function useFootstepSound() {
  return use(FootstepContext)
}

/** Drop inside a level to set the footstep sound for that level. */
export function FootstepSound({
  sound,
}: {
  sound: ((actx: AudioContext, variant: number) => void) | null
}) {
  const ctx = use(FootstepContext)
  useEffect(() => {
    if (!ctx) return
    const prev = ctx.getSound()
    ctx.setSound(sound as FootstepSoundFn | null)
    return () => {
      ctx.setSound(prev)
    }
  }, [ctx, sound])
  return null
}

export const dirtFootstep = makeClipFootstep(
  asset('/steps/walk-dirt.mp3'),
  [
    [0.1, 0.8],
    [0.95, 1.5],
    [1.8, 2.4],
    [2.6, 3.3],
    [3.4, 3.95],
    [4.1, 4.9],
    [5, 5.5],
    [5.7, 6.3],
  ],
  0.4,
)

export const woodFootstep = makeClipFootstep(
  asset('/steps/walk-wood.mp3'),
  [
    [0.1, 0.7],
    [0.8, 1.4],
    [1.5, 2.1],
    [2.2, 2.8],
    [2.9, 3.5],
    [3.5, 4.3],
    [4.35, 4.95],
    [5.0, 5.75],
  ],
  0.3,
)

export const swampFootstep = makeClipFootstep(
  asset('/steps/walk-swamp.mp3'),
  [
    [0.1, 0.9],
    [1.1, 2.05],
    [2.1, 3.0],
    [3.1, 4.0],
    [4.3, 5.2],
  ],
  0.2,
)

export const carpetFootstep = makeClipFootstep(
  asset('/steps/walk-carpet.mp3'),
  [
    [0.65, 1.1],
    [1.3, 1.85],
    [2.0, 2.4],
    [2.65, 3.0],
    [3.25, 3.8],
  ],
  0.4,
)

export const tileFootstep = makeClipFootstep(
  asset('/steps/walk-tile.mp3'),
  [
    [0.1, 0.5],
    [0.6, 1.2],
    [1.3, 2.2],
    [2.3, 2.8],
    [2.9, 3.6],
    // [3.7, 4.2],
  ],
  0.4,
)
