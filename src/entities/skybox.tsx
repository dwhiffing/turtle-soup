import { BackSide, EquirectangularReflectionMapping, TextureLoader } from 'three'
import { useLoader } from '@react-three/fiber'
import { useMemo } from 'react'

const skyboxVert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const skyboxFrag = `
uniform sampler2D map;
uniform float darken;
varying vec2 vUv;
void main() {
  vec4 color = texture2D(map, vUv);
  // vUv.y goes 0 (bottom) to 1 (top) on the sphere interior
  // darken toward horizon (y=0.5 on equirect = horizon)
  float horizon = 1.0 - abs(vUv.y - 0.5) * 2.0; // 0 at poles, 1 at horizon
  float dark = mix(1.0, mix(1.0, 0.25, darken), horizon);
  gl_FragColor = vec4(color.rgb * dark, 1.0);
}
`

export function Skybox({ url, darken = false, yOffset = 0 }: { url: string; darken?: boolean; yOffset?: number }) {
  const texture = useLoader(TextureLoader, url)
  useMemo(() => { texture.mapping = EquirectangularReflectionMapping }, [texture])
  return (
    <mesh position={[0, yOffset, 0]}>
      <sphereGeometry args={[500, 60, 40]} />
      <shaderMaterial
        uniforms={{ map: { value: texture }, darken: { value: darken ? 1.0 : 0.0 } }}
        vertexShader={skyboxVert}
        fragmentShader={skyboxFrag}
        side={BackSide}
      />
    </mesh>
  )
}

export default Skybox
