import { Bathroom } from './bathroom'
import { Bedroom } from './bedroom'
import { CornMaze } from './corn'
import { Swamp } from './swamp'

export const LEVELS = [Bathroom, Swamp, CornMaze, Bedroom]

export const Level = ({ level }: { level: number }) => {
  const Component = LEVELS[level - 1] ?? (() => null)
  return <Component />
}
