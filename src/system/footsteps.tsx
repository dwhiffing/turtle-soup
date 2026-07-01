import { createContext, use, useEffect, useRef, type ReactNode } from 'react'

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
      g.gain.value = gain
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
  if (ctx) ctx.setSound(sound as FootstepSoundFn | null)
  return null
}

export const dirtFootstep = makeClipFootstep(
  '/steps/walk-dirt.mp3',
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

export const woodFootstep = makeClipFootstep('/steps/walk-wood.mp3', [
  [0.1, 0.2],
  [0.9, 1.1],
  [1.9, 2.1],
  [3, 3.2],
  [4.1, 4.3],
])

export const swampFootstep = makeClipFootstep(
  '/steps/walk-swamp.mp3',
  [
    [0.1, 0.9],
    [1.1, 2.05],
    [2.1, 3.0],
    [3.1, 4.0],
    [4.3, 5.2],
  ],
  0.2,
)

export const carpetFootstep = makeClipFootstep('/steps/walk-carpet.mp3', [
  [0.65, 1.1],
  [1.3, 1.85],
  [2.0, 2.4],
  [2.65, 3.0],
  [3.25, 3.8],
])

/** Hard tile click (bathroom, concrete) — 5 variants */
export function tileFootstep(actx: AudioContext) {
  const now = actx.currentTime

  // Soft boot: lighter version of variant 1 — shorter, lower volume, less high-end bite
  const buf = actx.createBuffer(1, actx.sampleRate * 0.07, actx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 5)
  const src = actx.createBufferSource()
  src.buffer = buf
  const lo = actx.createBiquadFilter()
  lo.type = 'lowpass'
  lo.frequency.value = 400
  const hi = actx.createBiquadFilter()
  hi.type = 'highpass'
  hi.frequency.value = 2200
  const loGain = actx.createGain()
  loGain.gain.setValueAtTime(0.28, now)
  loGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
  const hiGain = actx.createGain()
  hiGain.gain.setValueAtTime(0.08, now)
  hiGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02)
  src.connect(lo).connect(loGain).connect(actx.destination)
  src.connect(hi).connect(hiGain).connect(actx.destination)
  src.start(now)
}
