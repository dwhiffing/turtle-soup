import { Bathroom } from './bathroom'
import { LevelThree } from './levelThree'
import { Swamp } from './swamp'

export const LEVELS = [Bathroom, Swamp, LevelThree]

export const Level = ({ level }: { level: number }) => {
  const Component = level > 0 ? LEVELS[level - 1] : () => null
  return <Component />
}
