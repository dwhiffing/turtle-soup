import React, { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor, Preload } from '@react-three/drei'
import { Controller } from './system/controller'
import { RootProviders } from './system'
import { gameStore } from './gameStore'
import { useStore } from 'zustand'
import { Level } from './levels'
import { useShallow } from 'zustand/react/shallow'
import { DEBUG } from './constants'

export function Game() {
  const [dpr, setDpr] = useState(2)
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
      <Canvas dpr={dpr} shadows>
        <PerformanceMonitor
          iterations={10}
          threshold={0.75}
          flipflops={4}
          onIncline={() => setDpr(3)}
          onDecline={() => setDpr(1)}
        />
        <Preload all />

        <RootProviders>
          <Controller level={level} />
          <Level level={level} />
          <ambientLight color="#936a1e" intensity={0.5} />
        </RootProviders>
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
  const dur = DEBUG || firstRender ? 1 : 2500
  useEffect(() => {
    if (!on) return
    setFirstRender(false)
    let timeout = window.setTimeout(() => {
      onPeak?.()
      window.setTimeout(() => onFinish?.(), dur / 2)
    }, dur)
    return () => window.clearTimeout(timeout)
  }, [on])

  return (
    <div
      className={`scene-fade ${on ? 'visible' : ''}`}
      style={{ transitionDuration: `${dur}ms`, opacity: on ? 1 : 0 }}
    />
  )
}
