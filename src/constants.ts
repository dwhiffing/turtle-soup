/** Resolves a public asset path using Vite's BASE_URL for subpath deployments (e.g. itch.io) */
export const asset = (path: string) =>
  import.meta.env.BASE_URL + path.replace(/^\//, '')

export const STARTING_LEVEL = 1
export const DEBUG = false
export const DEBUG_PHYSICS = false
