import { useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import { RepeatWrapping } from 'three'
import { asset } from '../../constants'

export function useWoodTexture(
  repeatX: number,
  repeatY: number,
  rotation = 0,
  offsetX = 0,
  offsetY = 0,
) {
  const tex = useTexture({
    map: asset('/wood2.webp'),
    normalMap: asset('/wood2-normal.webp'),
  })
  return useMemo(() => {
    const map = tex.map.clone()
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.set(repeatX, repeatY)
    map.rotation = rotation
    map.center.set(0.5, 0.5)
    map.offset.set(offsetX, offsetY)
    map.needsUpdate = true
    const normalMap = tex.normalMap.clone()
    normalMap.wrapS = normalMap.wrapT = RepeatWrapping
    normalMap.repeat.set(repeatX, repeatY)
    normalMap.rotation = rotation
    normalMap.center.set(0.5, 0.5)
    normalMap.offset.set(offsetX, offsetY)
    normalMap.needsUpdate = true
    return { map, normalMap }
  }, [repeatX, repeatY, rotation, offsetX, offsetY])
}

export function useWoodTexture2(
  repeatX: number,
  repeatY: number,
  rotation = 0,
  offsetX = 0,
  offsetY = 0,
) {
  const tex = useTexture({
    map: asset('/wood3.webp'),
    normalMap: asset('/wood3-normal.webp'),
  })
  return useMemo(() => {
    const map = tex.map.clone()
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.set(repeatX, repeatY)
    map.rotation = rotation
    map.center.set(0.5, 0.5)
    map.offset.set(offsetX, offsetY)
    map.needsUpdate = true
    const normalMap = tex.normalMap.clone()
    normalMap.wrapS = normalMap.wrapT = RepeatWrapping
    normalMap.repeat.set(repeatX, repeatY)
    normalMap.rotation = rotation
    normalMap.center.set(0.5, 0.5)
    normalMap.offset.set(offsetX, offsetY)
    normalMap.needsUpdate = true
    return { map, normalMap }
  }, [repeatX, repeatY, rotation, offsetX, offsetY])
}
