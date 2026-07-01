import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useGLTF } from '@react-three/drei'
import { asset } from '../../constants'

export function Bathtub(props: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number]
}) {
  const { nodes: _nodes, materials } = useGLTF(asset('/tub.glb'))
  const nodes = _nodes as any

  return (
    <RigidBody type="fixed" colliders={false}>
      <group {...props} dispose={null}>
        <CuboidCollider position={[0.5, 0, 0]} args={[0.5, 1.5, 1.3]} />

        <group position={[0.013, 0.672, 0]} scale={[0.862, 0.511, 1.661]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube_1.geometry}
            material={materials.Material}
          />
          <mesh
            geometry={nodes.Cube_2.geometry}
            material={materials['Material.008']}
          />
        </group>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube003.geometry}
          material={materials['Material.003']}
          position={[-0.535, 0.519, 0.569]}
          rotation={[Math.PI, -0.145, Math.PI]}
          scale={[1.523, 0.929, 4.152]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube005.geometry}
          material={materials['Material.003']}
          position={[-0.501, 0.541, -0.991]}
          rotation={[-Math.PI, 0.145, 0]}
          scale={[-1.523, -0.929, -4.152]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube004.geometry}
          material={materials['Material.003']}
          position={[0.525, 0.534, -0.994]}
          rotation={[0, 0.145, 0]}
          scale={[1.523, 0.929, 4.152]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube001.geometry}
          material={materials['Material.003']}
          position={[0.549, 0.526, 0.586]}
          rotation={[0, -0.145, -Math.PI]}
          scale={[-1.523, -0.929, -4.152]}
        />
      </group>
    </RigidBody>
  )
}

export default Bathtub
