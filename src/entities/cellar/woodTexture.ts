import { useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import { RepeatWrapping } from 'three'

export function useWoodTexture(repeatX: number, repeatY: number) {
  const tex = useTexture({
    map: '/wood2.webp',
    normalMap: '/wood2-normal.webp',
  })
  return useMemo(() => {
    const map = tex.map.clone()
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.set(repeatX, repeatY)
    map.needsUpdate = true
    const normalMap = tex.normalMap.clone()
    normalMap.wrapS = normalMap.wrapT = RepeatWrapping
    normalMap.repeat.set(repeatX, repeatY)
    normalMap.needsUpdate = true
    return { map, normalMap }
  }, [repeatX, repeatY])
}
