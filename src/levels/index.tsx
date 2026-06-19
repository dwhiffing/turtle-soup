import { Bathroom } from './bathroom'
import { CornMaze } from './corn'
import { Swamp } from './swamp'

export const LEVELS = [Bathroom, Swamp, CornMaze]

export const Level = ({ level }: { level: number }) => {
  const Component = level > 0 ? LEVELS[level - 1] : () => null
  return <Component />
}
