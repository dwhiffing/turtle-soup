import { Attic } from './attic'
import { Bathroom } from './bathroom'
import { Bedroom } from './bedroom'
import { Cellar } from './cellar'
import { CornMaze } from './corn'
import { Elevator } from './elevator'
import { Journey } from './journey'
import { Swamp } from './swamp'

export const LEVELS = [
  Bathroom,
  Swamp,
  CornMaze,
  Bedroom,
  Cellar,
  Attic,
  Elevator,
  Journey,
]

export const Level = ({ level }: { level: number }) => {
  const Component = LEVELS[level - 1] ?? (() => null)
  return <Component />
}
