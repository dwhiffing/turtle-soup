import { asset } from '../constants'

// Maps floor number (1-indexed, matching elevator buttons) to ambient sound file
const AMBIENT_SOUNDS: Record<number, string> = {
  1: asset('/ambience/bathroom.mp3'),
  2: asset('/ambience/swamp.mp3'),
  3: asset('/ambience/corn.mp3'),
  4: asset('/ambience/bedroom.mp3'),
  5: asset('/ambience/cellar.mp3'),
  6: asset('/ambience/attic.mp3'),
  7: asset('/ambience/journey.mp3'),
  8: asset('/ambience/winter.mp3'),
  9: asset('/ambience/graveyard.mp3'),
  10: asset('/ambience/dock.mp3'),
  11: asset('/ambience/library.mp3'),
  12: asset('/ambience/greenhouse.mp3'),
}

const FADE_DURATION = 2000 // ms
const TARGET_VOLUME = 0.5

let audioCtx: AudioContext | null = null
let currentSource: AudioBufferSourceNode | null = null
let currentGain: GainNode | null = null
let currentFloor: number | null = null
let pendingFloor: number | null = null
let loadingFloor: number | null = null
const bufferCache: Record<string, AudioBuffer> = {}
// Track ALL active sources so we can kill them all
const activeSources: Set<{ source: AudioBufferSourceNode; gain: GainNode }> =
  new Set()

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  return audioCtx
}

async function loadBuffer(url: string): Promise<AudioBuffer> {
  if (bufferCache[url]) return bufferCache[url]
  const response = await fetch(url)
  const arrayBuffer = await response.arrayBuffer()
  const ctx = getAudioContext()
  const buffer = await ctx.decodeAudioData(arrayBuffer)
  bufferCache[url] = buffer
  return buffer
}

function killSource(entry: { source: AudioBufferSourceNode; gain: GainNode }) {
  try {
    entry.source.stop()
  } catch {}
  entry.source.disconnect()
  entry.gain.disconnect()
  activeSources.delete(entry)
}

function fadeOutAndKill(
  entry: { source: AudioBufferSourceNode; gain: GainNode },
  duration: number,
) {
  const ctx = entry.gain.context
  entry.gain.gain.cancelScheduledValues(ctx.currentTime)
  entry.gain.gain.setValueAtTime(entry.gain.gain.value, ctx.currentTime)
  entry.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration / 1000)
  setTimeout(() => killSource(entry), duration)
}

async function startAmbient(floor: number) {
  const soundFile = AMBIENT_SOUNDS[floor]
  if (!soundFile) return

  // Already playing or loading this floor
  if ((currentFloor === floor && currentSource) || loadingFloor === floor)
    return

  const ctx = getAudioContext()

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      pendingFloor = floor
      return
    }
  }

  // Stop everything currently playing
  stopAllSources(FADE_DURATION)

  currentFloor = floor
  loadingFloor = floor
  pendingFloor = null

  try {
    const buffer = await loadBuffer(soundFile)
    if (currentFloor !== floor || loadingFloor !== floor) return
    loadingFloor = null

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)

    source.connect(gain)
    gain.connect(ctx.destination)
    source.start(0)

    const entry = { source, gain }
    activeSources.add(entry)
    currentSource = source
    currentGain = gain

    // Fade in
    gain.gain.linearRampToValueAtTime(
      TARGET_VOLUME,
      ctx.currentTime + FADE_DURATION / 1000,
    )
  } catch {
    pendingFloor = floor
    currentFloor = null
    loadingFloor = null
  }
}

function stopAllSources(fadeDuration: number) {
  currentSource = null
  currentGain = null
  for (const entry of [...activeSources]) {
    fadeOutAndKill(entry, fadeDuration)
  }
}

function stopAmbient() {
  pendingFloor = null
  currentFloor = null
  loadingFloor = null
  stopAllSources(FADE_DURATION)
}

// Listen for first user interaction to resume AudioContext
if (typeof window !== 'undefined') {
  const onInteraction = () => {
    if (audioCtx?.state === 'suspended') {
      audioCtx.resume()
    }
    if (pendingFloor != null) {
      const floor = pendingFloor
      pendingFloor = null
      startAmbient(floor)
    }
    window.removeEventListener('pointerdown', onInteraction)
    window.removeEventListener('keydown', onInteraction)
  }
  window.addEventListener('pointerdown', onInteraction)
  window.addEventListener('keydown', onInteraction)
}

export function startAmbientForFloor(floor: number) {
  startAmbient(floor)
}

export function stopAmbientSound() {
  stopAmbient()
}
