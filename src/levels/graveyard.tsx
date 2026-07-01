import React, { useMemo } from 'react'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { RepeatWrapping } from 'three'
import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Room } from '../entities/room'
import { SpawnPoint } from '../entities/spawnPoint'
import { dirtFootstep, FootstepSound } from '../system/footsteps'
import { LocomotionConfig } from '../system/locomotion'
import { asset } from '../constants'

export function Graveyard() {
  return (
    <Room
      skybox={asset('/swamp-skybox.webp')}
      skyboxDarken={0.9}
      skyboxTint="#060810"
      skyboxTintAmount={0.75}
      hideWalls
      position={[0, 0, 0]}
      customFloor={<GraveyardFloor />}>
      <FootstepSound sound={dirtFootstep} />
      <LocomotionConfig
        speed={0.6}
        bobAmplitude={0.014}
        bobFrequency={0.9}
        cameraHeight={0.17}
        stepOffset={150}
      />

      <SpawnPoint position={[-0.04, 0.05, -0.03]} rotation={[0, 0, 0]} />
      <MistLayer />

      {/* Deep night ambient */}
      <ambientLight color="#253246" intensity={15} />
      {/* Eerie backlight glow — moonlight from behind */}
      <pointLight
        castShadow
        color="#3a5070"
        intensity={150}
        distance={14}
        position={[-0.11, 1.5, -0.23]}
      />
      <pointLight
        castShadow
        color="#1e2a3a"
        intensity={60}
        distance={8}
        position={[-1.5, 0.8, 0]}
      />

      {/* Gravestones and crosses in concentric rings facing spawn point */}
      {(() => {
        const minDist = 0.5
        const placed: [number, number][] = []
        const elements: React.ReactElement[] = []
        const rings = [
          { radius: 0.6, count: 5, scale: 1.0 },
          { radius: 1.1, count: 8, scale: 1.05 },
          { radius: 1.7, count: 13, scale: 1.0 },
          { radius: 2.4, count: 18, scale: 0.95 },
          { radius: 3.2, count: 20, scale: 0.9 },
        ]
        rings.forEach((ring, ri) => {
          for (let i = 0; i < ring.count; i++) {
            const angle = (i / ring.count) * Math.PI * 2 + ri * 0.5
            const jx = Math.sin(ri * 83 + i * 61.7) * 0.3
            const jz = Math.sin(ri * 147 + i * 43.3) * 0.3
            const x = Math.cos(angle) * ring.radius + jx
            const z = Math.sin(angle) * ring.radius + jz
            const tooClose = placed.some(
              ([px, pz]) => (px - x) ** 2 + (pz - z) ** 2 < minDist ** 2,
            )
            if (tooClose) continue
            placed.push([x, z])
            const rot = Math.atan2(-0.04 - x, -0.03 - z)
            const tilt = Math.sin(ri * 67 + i * 53.1) * 0.06
            const useCross = (ri + i) % 3 === 0
            const Component = useCross ? Cross : Gravestone
            elements.push(
              <Component
                key={`grave-${ri}-${i}`}
                position={[x, 0, z]}
                rotation={[0, rot, 0]}
                scale={ring.scale + Math.sin(i * 29.3) * 0.15}
                tilt={tilt}
              />,
            )
          }
        })
        return elements
      })()}

      {/* Dead trees in concentric rings with increasing density */}
      {[
        { radius: 2.5, count: 6, scale: 1.5 },
        { radius: 3.8, count: 10, scale: 1.7 },
        { radius: 5.2, count: 16, scale: 1.9 },
        { radius: 6.8, count: 22, scale: 2.0 },
        { radius: 8.5, count: 30, scale: 2.1 },
      ].flatMap((ring, ri) =>
        Array.from({ length: ring.count }, (_, i) => {
          const angle = (i / ring.count) * Math.PI * 2 + ri * 0.4
          const jx = Math.sin(ri * 100 + i * 73.1) * 0.5
          const jz = Math.sin(ri * 200 + i * 37.7) * 0.5
          const x = Math.cos(angle) * ring.radius + jx
          const z = Math.sin(angle) * ring.radius + jz
          const rot = Math.sin(ri * 50 + i * 23.3) * Math.PI
          return (
            <DeadTree
              key={`tree-${ri}-${i}`}
              position={[x, 0, z]}
              rotation={[0, rot, 0]}
              scale={ring.scale + Math.sin(i * 17.3) * 0.2}
            />
          )
        }),
      )}
    </Room>
  )
}

function GraveyardFloor() {
  const texture = useTexture(asset('/ground-texture.webp'))
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(20, 20)
  const SIZE = 20
  return (
    <>
      <CuboidCollider args={[SIZE / 2, 0.01, SIZE / 2]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[SIZE, SIZE]} />
        <meshStandardMaterial
          map={texture}
          color="#2a2d20"
          roughness={1}
          metalness={0}
        />
      </mesh>
    </>
  )
}

// Bare dead tree — no leaves, gnarled branches
function DeadTree({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}) {
  const s = scale
  const trunkH = 1.4 * s
  const trunkR = 0.045 * s
  const trunkTopR = 0.032 * s

  const branches = useMemo(
    () => [
      { leanX: 0.35, leanZ: 0.1, h: 0.7 * s, botR: trunkTopR, topR: 0.016 * s },
      {
        leanX: -0.28,
        leanZ: -0.12,
        h: 0.65 * s,
        botR: trunkTopR,
        topR: 0.014 * s,
      },
      {
        leanX: 0.15,
        leanZ: 0.4,
        h: 0.55 * s,
        botR: 0.018 * s,
        topR: 0.009 * s,
      },
      {
        leanX: -0.1,
        leanZ: -0.38,
        h: 0.5 * s,
        botR: 0.016 * s,
        topR: 0.008 * s,
      },
    ],
    [s, trunkTopR],
  )

  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider
          args={[trunkR, trunkH / 2, trunkR]}
          position={[0, trunkH / 2, 0]}
        />
        {/* Main trunk */}
        <mesh castShadow position={[0, trunkH / 2, 0]}>
          <cylinderGeometry args={[trunkTopR, trunkR, trunkH, 7]} />
          <meshStandardMaterial color="#1e1c18" roughness={1} metalness={0} />
        </mesh>
        {/* Gnarled branches — no leaves */}
        {branches.map((b, i) => (
          <group
            key={i}
            position={[0, trunkH, 0]}
            rotation={[b.leanX, i * 1.3, b.leanZ]}>
            <mesh castShadow position={[0, b.h / 2, 0]}>
              <cylinderGeometry args={[b.topR, b.botR, b.h, 5]} />
              <meshStandardMaterial
                color="#1e1c18"
                roughness={1}
                metalness={0}
              />
            </mesh>
            {/* Small twig */}
            <group
              position={[0, b.h, 0]}
              rotation={[b.leanX * 1.5, 0, -b.leanZ]}>
              <mesh castShadow position={[0, b.h * 0.3, 0]}>
                <cylinderGeometry
                  args={[b.topR * 0.5, b.topR * 0.8, b.h * 0.55, 4]}
                />
                <meshStandardMaterial color="#1a1814" roughness={1} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </RigidBody>
  )
}

// Arched gravestone slab
function Gravestone({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
  tilt = 0,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  tilt?: number
}) {
  const s = scale
  const w = 0.22 * s
  const h = 0.38 * s
  const d = 0.055 * s
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider args={[w / 2, h / 2, d / 2]} position={[0, h / 2, 0]} />
        {/* Main slab */}
        <mesh
          castShadow
          receiveShadow
          position={[0, h / 2, 0]}
          rotation={[tilt, 0, 0]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color="#2c2e30"
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

// Stone cross
function Cross({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  scale = 1,
  tilt = 0,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  tilt?: number
}) {
  const s = scale
  const d = 0.05 * s
  return (
    <RigidBody type="fixed" colliders={false}>
      <group position={position} rotation={rotation}>
        <CuboidCollider
          args={[0.05 * s, 0.3 * s, d / 2]}
          position={[0, 0.3 * s, 0]}
        />
        {/* Vertical beam */}
        <mesh
          castShadow
          receiveShadow
          position={[0, 0.3 * s, 0]}
          rotation={[tilt, 0, 0]}>
          <boxGeometry args={[0.07 * s, 0.6 * s, d]} />
          <meshStandardMaterial
            color="#2a2c2e"
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>
        {/* Horizontal beam */}
        <mesh
          castShadow
          receiveShadow
          position={[0, 0.42 * s, 0]}
          rotation={[tilt, 0, 0]}>
          <boxGeometry args={[0.28 * s, 0.065 * s, d]} />
          <meshStandardMaterial
            color="#272929"
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>
      </group>
    </RigidBody>
  )
}

const mistVert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const mistFrag = `
uniform float uTime;
uniform vec2 uSeed;
uniform vec2 uSpeed;
varying vec2 vUv;

// Tiling hash — period P
float hash(vec2 p, vec2 P) {
  p = mod(p, P);
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 17.5);
  return fract(p.x * p.y);
}

// Tiling value noise with period P
float noise(vec2 p, vec2 P) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i,              P), hash(i + vec2(1,0), P), u.x),
    mix(hash(i + vec2(0,1), P), hash(i + vec2(1,1), P), u.x),
    u.y
  );
}

// Tiling FBM — each octave has a period that is a multiple of the base
float fbm(vec2 p, vec2 baseP) {
  float v = 0.0;
  float a = 0.5;
  vec2 P = baseP;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p, P);
    p *= 2.0;
    P *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 PERIOD = vec2(8.0, 8.0);
  vec2 uv = vUv * 6.0 + uSeed;
  vec2 drift = mod(vec2(uTime * uSpeed.x, uTime * uSpeed.y), PERIOD);
  vec2 p = uv + drift;
  vec2 warp = vec2(
    fbm(p * 0.4,                    PERIOD),
    fbm(p * 0.4 + vec2(8.0, 0.0),   PERIOD)
  ) * 2.0 - 1.0;
  float n = fbm(p + warp * 2.5, PERIOD);
  float alpha = smoothstep(0.2, 0.65, n) * 0.1;
  gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
}
`

const MIST_LAYERS = [
  { y: 0.1, seed: [0.0, 0.0], speedX: 0.16, speedZ: 0.04 },
  { y: 0.2, seed: [13.7, 5.3], speedX: -0.11, speedZ: 0.07 },
  { y: 0.32, seed: [27.1, 19.9], speedX: 0.09, speedZ: -0.05 },
]

function MistLayer() {
  const uniforms = useMemo(
    () =>
      MIST_LAYERS.map((layer) => ({
        uTime: { value: 0 },
        uSeed: { value: layer.seed },
        uSpeed: { value: [layer.speedX, layer.speedZ] },
      })),
    [],
  )

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    uniforms.forEach((u) => {
      u.uTime.value = t
    })
  })

  return (
    <>
      {MIST_LAYERS.map((layer, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, layer.y, 0]}>
          <planeGeometry args={[20, 20]} />
          <shaderMaterial
            vertexShader={mistVert}
            fragmentShader={mistFrag}
            uniforms={uniforms[i]}
            transparent
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  )
}
