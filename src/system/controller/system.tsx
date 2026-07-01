import { type World } from 'koota'
import { Quaternion, Vector3 } from 'three'
import { gameStore } from '../../gameStore'
import type { LocomotionOptions } from '../index'
import { Controllable, Mesh, PhysicsBody } from '../traits'

const _quat = new Quaternion()
const forwardVec = new Vector3()
const strafeVec = new Vector3()
const _moveVec = new Vector3()
const _upVec = new Vector3(0, 1, 0)

let locomotion: LocomotionOptions = {
  cameraHeight: 0,
  speed: 0.75,
  bobAmplitude: 0,
  bobFrequency: 1,
}
export function setLocomotion(opts: LocomotionOptions) {
  locomotion = opts
}
export function getLocomotion() {
  return locomotion
}

const _win = typeof window !== 'undefined' ? (window as any) : null

// Persist key state on the window so hot reloads share the same sets
if (_win && !_win.__gameKeys) {
  _win.__gameKeys = new Set<string>()
  _win.__gameJustPressed = new Set<string>()
}

const keys: Set<string> = _win?.__gameKeys ?? new Set()
let justPressed: Set<string> = _win?.__gameJustPressed ?? new Set()

let listenersRegistered = false

function initKeyboardListeners() {
  if (listenersRegistered) return
  if (!_win) return
  listenersRegistered = true

  let hasFocus = false

  window.addEventListener('keydown', (e) => {
    keys.add(e.key.toLowerCase())
    if (!e.repeat) justPressed.add(e.key.toLowerCase())
  })

  window.addEventListener('keyup', (e) => {
    keys.delete(e.key.toLowerCase())
  })

  document.addEventListener('pointerlockchange', () => {
    hasFocus = !!document.pointerLockElement
    if (!hasFocus) keys.clear()
  })

  window.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || !hasFocus) return
    keys.add(' ')
  })

  window.addEventListener('mouseup', (e) => {
    if (e.button !== 0) return
    keys.delete(' ')
  })
}

export function isMovementKeyDown() {
  return (
    keys.has('w') ||
    keys.has('arrowup') ||
    keys.has('s') ||
    keys.has('arrowdown') ||
    keys.has('a') ||
    keys.has('arrowleft') ||
    keys.has('d') ||
    keys.has('arrowright')
  )
}

export const controllerInputSystem = (world: World, _delta: number) => {
  initKeyboardListeners()

  if (gameStore.getState().allowMovement) {
    if (justPressed.has(' ')) {
      if (gameStore.getState().level !== 1) gameStore.getState().goToLevel(1)
    }
    moveEntities(world)
  }

  justPressed.clear()
  if (_win) _win.__gameJustPressed = justPressed
}

export default controllerInputSystem

function moveEntities(world: World) {
  const fKey = keys.has('w') || keys.has('arrowup') ? 1 : 0
  const bKey = keys.has('s') || keys.has('arrowdown') ? 1 : 0
  const lKey = keys.has('a') || keys.has('arrowleft') ? 1 : 0
  const rKey = keys.has('d') || keys.has('arrowright') ? 1 : 0

  for (const entity of world.query(Controllable)) {
    const cam = (entity.get(Mesh) as any).getObjectByName?.(
      'playerCamera',
      true,
    )

    cam?.getWorldQuaternion?.(_quat)
    forwardVec.set(0, 0, -1).applyQuaternion(_quat)
    forwardVec.y = 0
    forwardVec.normalize()
    strafeVec.copy(forwardVec).cross(_upVec)

    _moveVec
      .set(0, 0, 0)
      .addScaledVector(forwardVec, fKey - bKey)
      .addScaledVector(strafeVec, rKey - lKey)
    if (_moveVec.lengthSq() > 0) _moveVec.normalize()

    const phys = entity.get(PhysicsBody)?.api as any
    const speed = locomotion.speed ?? 0.75
    const lInvel = { x: _moveVec.x * speed, y: 0, z: _moveVec.z * speed }
    phys.current.setLinvel(lInvel, true)
  }
}
