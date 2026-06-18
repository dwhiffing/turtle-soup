import { Bathroom } from './bathroom'
import { LevelThree } from './levelThree'
import { LevelTwo } from './levelTwo'

export const LEVELS = [Bathroom, LevelTwo, LevelThree]

export const Level = ({ level }: { level: number }) => {
  const Component = level > 0 ? LEVELS[level - 1] : () => null
  return <Component />
}
