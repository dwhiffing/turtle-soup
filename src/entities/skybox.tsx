import { BackSide, Color, EquirectangularReflectionMapping, TextureLoader } from 'three'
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
uniform vec3 tint;
uniform float tintAmount;
varying vec2 vUv;
void main() {
  vec4 color = texture2D(map, vUv);
  float horizon = 1.0 - abs(vUv.y - 0.5) * 2.0;
  float dark = mix(1.0, mix(1.0, 0.25, darken), horizon);
  vec3 tinted = mix(color.rgb, color.rgb * tint, tintAmount);
  gl_FragColor = vec4(tinted * dark, 1.0);
}
`

export function Skybox({ url, darken = 0, tint, tintAmount = 0.5, yOffset = 0 }: { url: string; darken?: boolean | number; tint?: string; tintAmount?: number; yOffset?: number }) {
  const texture = useLoader(TextureLoader, url)
  useMemo(() => { texture.mapping = EquirectangularReflectionMapping }, [texture])
  const darkenVal = typeof darken === 'boolean' ? (darken ? 1.0 : 0.0) : darken
  const tintColor = useMemo(() => tint ? new Color(tint) : new Color(1, 1, 1), [tint])
  return (
    <mesh position={[0, yOffset, 0]}>
      <sphereGeometry args={[500, 60, 40]} />
      <shaderMaterial
        uniforms={{ map: { value: texture }, darken: { value: darkenVal }, tint: { value: tintColor }, tintAmount: { value: tint ? tintAmount : 0 } }}
        vertexShader={skyboxVert}
        fragmentShader={skyboxFrag}
        side={BackSide}
      />
    </mesh>
  )
}

export default Skybox
