import { useRef } from 'react'
import { BoxGeometry, BufferAttribute, type Object3D } from 'three'
import { CuboidCollider } from '@react-three/rapier'

export const roomHeight = 1.5

export function Room(props: {
  position: [number, number, number]
  children?: React.ReactNode
  hideCeiling?: boolean
}) {
  const ref = useRef<Object3D>(null)
  const [rw, rh, rd] = [4, roomHeight, 4]
  const w = rw / 2
  const d = rd / 2
  const h = rh / 2
  const t = 0.02

  return (
    <group ref={ref} position={props.position}>
      <Plane key="floor" meshArgs={[rw, t, rd]} position={[0, 0, 0]} />
      {!props.hideCeiling && (
        <Plane
          key="ceiling"
          meshArgs={[rw, t * 2, rd]}
          position={[0, rh + t, 0]}
        />
      )}
      <Plane key="north" meshArgs={[rw, rh, t * 2]} position={[0, h, d - t]} />
      <Plane key="south" meshArgs={[rw, rh, t * 2]} position={[0, h, -d + t]} />
      <Plane key="east" meshArgs={[t * 2, rh, rd]} position={[w - t, h, 0]} />
      <Plane key="west" meshArgs={[t * 2, rh, rd]} position={[-w + t, h, 0]} />
      {props.children}
    </group>
  )
}

function Plane({
  meshArgs,
  position,
}: {
  meshArgs: [number, number, number]
  position: [number, number, number]
}) {
  return (
    <>
      <CuboidCollider
        args={meshArgs.map((n) => n / 2) as [number, number, number]}
        position={position}
      />
      <mesh castShadow receiveShadow position={position}>
        <primitive object={getBoxGeometry(...meshArgs, 2)} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </>
  )
}

const getBoxGeometry = (
  width: number,
  height: number,
  depth: number,
  scale: number = 1,
) => {
  const geometry = new BoxGeometry(width, height, depth)
  const uv = geometry.attributes.uv
  const pos = geometry.attributes.position

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)

    if (i < 8) uv.setXY(i, z / scale, y / scale)
    else if (i < 16) uv.setXY(i, x / scale, z / scale)
    else uv.setXY(i, x / scale, y / scale)
  }
  uv.needsUpdate = true

  const uvArray = new Float32Array(uv.array.length)
  uvArray.set(uv.array)
  const uv2 = new BufferAttribute(uvArray, 2)
  geometry.setAttribute('uv2', uv2)

  return geometry
}
