import { useRef, Suspense } from 'react'
import { BoxGeometry, BufferAttribute, Texture, type Object3D } from 'three'
import { CuboidCollider } from '@react-three/rapier'
import { Skybox } from './skybox'
import { gameStore } from '../gameStore'
import { DEBUG } from '../constants'

export function Room(props: {
  position: [number, number, number]
  children?: React.ReactNode
  hideCeiling?: boolean
  floorTexture?: Texture
  wallTexture?: Texture
  wallNormalMap?: Texture
  skybox?: string
  skyboxDarken?: boolean | number
  skyboxTint?: string
  skyboxTintAmount?: number
  skyboxYOffset?: number
  hideWalls?: boolean
  hideSouthWall?: boolean
  hideEastWall?: boolean
  customFloor?: React.ReactNode
  roomSize?: number
  roomHeight?: number
  wallRoughness?: number
  wallMetalness?: number
  wallMaterialProps?: Record<string, unknown>
  floorRoughness?: number
  floorMetalness?: number
  floorMaterialProps?: Record<string, unknown>
}) {
  const ref = useRef<Object3D>(null)
  const [rw, rh, rd] = [
    props.roomSize ?? 4,
    props.roomHeight ?? 1.5,
    props.roomSize ?? 4,
  ]
  const w = rw / 2
  const d = rd / 2
  const h = rh / 2
  const t = 0.02

  return (
    <group ref={ref} position={props.position}>
      {props.customFloor ?? (
        <Plane
          key="floor"
          meshArgs={[rw, t, rd]}
          position={[0, 0, 0]}
          texture={props.floorTexture}
          roughness={props.floorRoughness}
          metalness={props.floorMetalness}
          materialProps={props.floorMaterialProps}
        />
      )}
      {!props.hideCeiling && !props.hideWalls && (
        <Plane
          key="ceiling"
          meshArgs={[rw, t * 2, rd]}
          position={[0, rh + t, 0]}
          texture={props.floorTexture}
          roughness={props.floorRoughness}
          metalness={props.floorMetalness}
          materialProps={props.floorMaterialProps}
          flipNormal
        />
      )}
      <Plane
        key="north"
        meshArgs={[rw, rh, t * 2]}
        position={[0, h, d - t]}
        texture={props.wallTexture}
        normalMap={props.wallNormalMap}
        roughness={props.wallRoughness}
        metalness={props.wallMetalness}
        materialProps={props.wallMaterialProps}
        colliderOnly={props.hideWalls}
        isWall
      />
      <Plane
        key="south"
        meshArgs={[rw, rh, t * 2]}
        position={[0, h, -d + t]}
        texture={props.wallTexture}
        normalMap={props.wallNormalMap}
        roughness={props.wallRoughness}
        metalness={props.wallMetalness}
        materialProps={props.wallMaterialProps}
        colliderOnly={props.hideWalls || props.hideSouthWall}
        isWall
      />
      <Plane
        key="east"
        meshArgs={[t * 2, rh, rd]}
        position={[w - t, h, 0]}
        texture={props.wallTexture}
        normalMap={props.wallNormalMap}
        roughness={props.wallRoughness}
        metalness={props.wallMetalness}
        materialProps={props.wallMaterialProps}
        colliderOnly={props.hideWalls || props.hideEastWall}
        isWall
      />
      <Plane
        key="west"
        meshArgs={[t * 2, rh, rd]}
        position={[-w + t, h, 0]}
        texture={props.wallTexture}
        normalMap={props.wallNormalMap}
        roughness={props.wallRoughness}
        metalness={props.wallMetalness}
        materialProps={props.wallMaterialProps}
        colliderOnly={props.hideWalls}
        isWall
      />
      {props.skybox && (
        <Suspense>
          <Skybox
            url={props.skybox}
            darken={props.skyboxDarken}
            tint={props.skyboxTint}
            tintAmount={props.skyboxTintAmount}
            yOffset={props.skyboxYOffset}
          />
        </Suspense>
      )}
      {props.children}
    </group>
  )
}

function Plane({
  meshArgs,
  position,
  texture,
  normalMap,
  flipNormal,
  colliderOnly,
  isWall,
  roughness,
  metalness,
  materialProps,
}: {
  meshArgs: [number, number, number]
  position: [number, number, number]
  texture?: Texture
  normalMap?: Texture
  flipNormal?: boolean
  colliderOnly?: boolean
  isWall?: boolean
  roughness?: number
  metalness?: number
  materialProps?: Record<string, unknown>
}) {
  return (
    <>
      <CuboidCollider
        args={meshArgs.map((n) => n / 2) as [number, number, number]}
        position={position}
        onCollisionEnter={
          isWall && !DEBUG
            ? () => {
                if (gameStore.getState().level !== 1)
                  gameStore.getState().goToLevel(1)
              }
            : undefined
        }
      />
      {!colliderOnly && (
        <mesh
          castShadow
          receiveShadow
          position={position}
          rotation={flipNormal ? [Math.PI, 0, 0] : [0, 0, 0]}>
          <primitive object={getBoxGeometry(...meshArgs, 2)} />
          {texture ? (
            <meshStandardMaterial
              map={texture}
              normalMap={normalMap}
              roughness={roughness ?? 0.4}
              metalness={metalness ?? 0.05}
              {...(materialProps as any)}
            />
          ) : (
            <meshStandardMaterial color="#222" />
          )}
        </mesh>
      )}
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
