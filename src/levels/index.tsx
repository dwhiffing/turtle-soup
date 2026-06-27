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

export const LEVELS = [
  Bathroom, // winter
  Swamp, // summer
  CornMaze, // fall
  Bedroom, // summer
  Cellar, // winter
  Attic, // spring
  Elevator,
  Journey, // summer
  Winter, // winter
  Graveyard, // fall
  DockScene, // summer
  // Seanace: floating candles spring?
  // Grief (hello?) fall
]

export const Level = ({ level }: { level: number }) => {
  const Component = LEVELS[level - 1] ?? (() => null)
  return <Component />
}
