import { Attic } from './attic'
import { Bathroom } from './bathroom'
import { Bedroom } from './bedroom'
import { Cellar } from './cellar'
import { CornMaze } from './corn'
import { Elevator } from './elevator'
import { Journey } from './journey'
import { Swamp } from './swamp'
import { Winter } from './winter'
import { Graveyard } from './graveyard'
import { DockScene } from './dock'
import { Library } from './library'
// import { Greenhouse } from './greenhouse'

export const LEVELS = [
  Elevator,
  Bathroom, // winter
  Swamp, // summer
  CornMaze, // fall
  Bedroom, // summer
  Cellar, // winter
  Attic, // spring
  Journey, // summer
  Winter, // winter
  Graveyard, // fall
  DockScene, // summer
  Library, // warm rain/thunderstorm fall
  // Greenhouse, // spring
  // Grief (hello?) fall
]

export const PREVIEW_IMAGES = [
  'bath.webp',
  'swamp.webp',
  'corn.webp',
  'bedroom.webp',
  'cellar.webp',
  'attic.webp',
  'journey.webp',
  'winter.webp',
  'graveyard.webp',
  'dock.webp',
  'library.webp',
  'greenhouse.webp',
]

export const Level = ({ level }: { level: number }) => {
  const Component = LEVELS[level - 1] ?? (() => null)
  return <Component />
}
