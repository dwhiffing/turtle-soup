import { Bathroom } from './bathroom'
import { Bedroom } from './bedroom'
import { Cellar } from './cellar'
import { CornMaze } from './corn'
import { Swamp } from './swamp'

export const LEVELS = [Bathroom, Swamp, CornMaze, Bedroom, Cellar]

export const Level = ({ level }: { level: number }) => {
  const Component = LEVELS[level - 1] ?? (() => null)
  return <Component />
}
