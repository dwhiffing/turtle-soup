import { useWorld } from 'koota/react'
import { useEffect, useRef } from 'react'
import { type Object3D } from 'three'
import { Controllable, Mesh, PhysicsBody } from '../traits'
import { PerspectiveCamera, PointerLockControls } from '@react-three/drei'
import { RigidBody, CylinderCollider } from '@react-three/rapier'
import { useStore } from 'zustand'
import { gameStore } from '../../gameStore'

export function Controller({ level }: { level: number }) {
  const world = useWorld()
  const bodyRef = useRef<any>(null)
  const perspCamRef = useRef<any>(null)
  const ref = useRef<Object3D>(null)
  const spawnPosition = useStore(gameStore, (s) => s.spawnPosition)
  const spawnRotationY = useStore(gameStore, (s) => s.spawnRotationY)
  const [x, y, z] = spawnPosition

  useEffect(() => {
    bodyRef.current?.setTranslation({ x: x, y: y, z: z }, true)
    bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true)
    bodyRef.current?.setAngvel({ x: 0, y: 0, z: 0 }, true)
    if (perspCamRef.current) {
      perspCamRef.current.rotation.set(0, spawnRotationY - Math.PI, 0)
    }
  }, [level, spawnRotationY])

  useEffect(() => {
    if (!ref.current) return

    const entity = world.spawn(
      Controllable,
      Mesh(ref.current ?? undefined),
      PhysicsBody({ api: bodyRef }),
    )

    return () => void entity.destroy()
  }, [world, x, y, z])

  return (
    <group ref={ref}>
      <RigidBody
        colliders={false}
        lockRotations
        ref={bodyRef}
        type="dynamic"
        position={[x, y, z]}
        mass={1}>
        <CylinderCollider args={[0.45, 0.15]} />
        <PerspectiveCamera
          ref={perspCamRef}
          makeDefault
          name="playerCamera"
          fov={75}
          position={[0, 0.18, 0]}
          zoom={1.6}
          rotation={[0, -Math.PI, 0]}
        />
        <PointerLockControls
          ref={(controls: any) => {
            if (controls && !controls.isLocked) {
              try {
                controls.lock()
              } catch {}
            }
          }}
          enabled
          camera={perspCamRef.current}
        />
      </RigidBody>
    </group>
  )
}
