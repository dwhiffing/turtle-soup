import React, { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { Controller } from './system/controller'
import { RootProviders } from './system'
import { FootstepProvider } from './system/footsteps'
import { gameStore } from './gameStore'
import { useStore } from 'zustand'
import { Level } from './levels'
import { useShallow } from 'zustand/react/shallow'
import { DEBUG } from './constants'

export function Game() {
  const [level, pendingLevel, setLevel, setAllowMovement] = useStore(
    gameStore,
    useShallow((s) => [
      s.level,
      s.pendingLevel,
      s.setLevel,
      s.setAllowMovement,
    ]),
  )

  return (
    <>
      <Canvas dpr={0.25} shadows="soft" gl={{ antialias: false }}>
        <Preload all />

        <FootstepProvider>
          <RootProviders>
            <Controller level={level} />
            <Level level={level} />
          </RootProviders>
        </FootstepProvider>
      </Canvas>
      <div className="crosshair">
        <div />
      </div>
      <Fade
        on={pendingLevel !== -1}
        onPeak={() => setLevel(pendingLevel)}
        onFinish={() => setAllowMovement(true)}
      />
    </>
  )
}

export default Game

const Fade = ({
  on,
  onPeak,
  onFinish,
}: {
  on: boolean
  onPeak: () => void
  onFinish: () => void
}) => {
  const [firstRender, setFirstRender] = useState(true)
  const [held, setHeld] = useState(false)
  const dur = DEBUG || firstRender ? 500 : 1500
  useEffect(() => {
    if (!on) return
    setFirstRender(false)
    setHeld(true)
    let timeout = window.setTimeout(() => {
      onPeak?.()
      // Wait for the new level to fully render before fading out
      let framesWaited = 0
      const waitFrames = () => {
        requestAnimationFrame(() => {
          framesWaited++
          if (framesWaited < 10) {
            waitFrames()
          } else {
            setHeld(false)
            onFinish?.()
          }
        })
      }
      waitFrames()
    }, dur)
    return () => window.clearTimeout(timeout)
  }, [on])

  const visible = on || held

  return (
    <div
      className={`scene-fade ${visible ? 'visible' : ''}`}
      style={{ transitionDuration: `${dur}ms`, opacity: visible ? 1 : 0 }}
    />
  )
}
