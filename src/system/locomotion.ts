import { createContext, use } from 'react'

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

export interface LocomotionContextValue {
  get: () => LocomotionOptions
  set: (opts: LocomotionOptions) => void
}

export const LocomotionContext = createContext<LocomotionContextValue | null>(
  null,
)

export function useLocomotion() {
  return use(LocomotionContext)
}

/** Drop inside a level to override locomotion settings for that level. */
export function LocomotionConfig(opts: LocomotionOptions) {
  const ctx = use(LocomotionContext)
  if (ctx) ctx.set(opts)
  return null
}
