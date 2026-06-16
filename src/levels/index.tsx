import { LevelOne } from './levelOne'
import { LevelThree } from './levelThree'
import { LevelTwo } from './levelTwo'

export const LEVELS = [LevelOne, LevelTwo, LevelThree]

export const Level = ({ level }: { level: number }) => {
  const Component = level > 0 ? LEVELS[level - 1] : () => null
  return <Component />
}
