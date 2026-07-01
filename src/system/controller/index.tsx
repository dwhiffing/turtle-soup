import { useWorld } from 'koota/react'
import { useEffect, useRef, useState } from 'react'
import {
  type Object3D,
  PerspectiveCamera as PerspectiveCameraImpl,
} from 'three'
import { Controllable, Mesh, PhysicsBody } from '../traits'
import { PerspectiveCamera, PointerLockControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { RigidBody, CylinderCollider } from '@react-three/rapier'
import { useStore } from 'zustand'
import { gameStore } from '../../gameStore'

export function Controller({ level }: { level: number }) {
  const world = useWorld()
  const bodyRef = useRef<any>(null)
  const perspCamRef = useRef<any>(null)
  const ref = useRef<Object3D>(null)
  const domElement = useThree((s) => s.gl.domElement)
  const [stableCamera, setStableCamera] =
    useState<PerspectiveCameraImpl | null>(null)
  const spawnPosition = useStore(gameStore, (s) => s.spawnPosition)
  const spawnRotationY = useStore(gameStore, (s) => s.spawnRotationY)
  const [x, y, z] = spawnPosition

  // Freeze body on level change to prevent falling, unfreeze after teleport
  useEffect(() => {
    const body = bodyRef.current
    if (!body) return
    body.setBodyType(2, true) // 2 = kinematic — immune to gravity
    body.setTranslation({ x, y, z }, true)
    body.setLinvel({ x: 0, y: 0, z: 0 }, true)
    body.setAngvel({ x: 0, y: 0, z: 0 }, true)
    if (perspCamRef.current) {
      perspCamRef.current.rotation.set(0, spawnRotationY - Math.PI, 0)
    }
    // Restore to dynamic after a frame so physics resumes
    const raf = requestAnimationFrame(() => {
      body.setBodyType(0, true) // 0 = dynamic
    })
    return () => cancelAnimationFrame(raf)
  }, [level, x, y, z, spawnRotationY])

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
      {stableCamera && (
        <PointerLockControls camera={stableCamera} domElement={domElement} />
      )}
      <RigidBody
        colliders={false}
        lockRotations
        ref={bodyRef}
        type="dynamic"
        position={[0, 0, 0]}
        mass={1}>
        <CylinderCollider args={[0.45, 0.15]} />
        <PerspectiveCamera
          ref={(cam: any) => {
            perspCamRef.current = cam
            if (cam && !stableCamera) setStableCamera(cam)
          }}
          makeDefault
          name="playerCamera"
          fov={75}
          position={[0, 0.18, 0]}
          zoom={1.6}
          rotation={[0, -Math.PI, 0]}
        />
      </RigidBody>
    </group>
  )
}
