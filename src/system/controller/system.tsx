import { type World } from 'koota'
import { Quaternion, Vector3 } from 'three'
import { Controllable, Mesh, PhysicsBody } from '../traits'
import { gameStore } from '../../gameStore'

const _quat = new Quaternion()
const forwardVec = new Vector3()
const strafeVec = new Vector3()
const _moveVec = new Vector3()
const _upVec = new Vector3(0, 1, 0)

let keys = new Set<string>()
let justPressed = new Set<string>()
let initialized = false

function initKeyboardListeners() {
  if (initialized) return
  initialized = true

  if (typeof window === 'undefined') return

  window.addEventListener('keydown', (e) => {
    keys.add(e.key.toLowerCase())
    if (!e.repeat) justPressed.add(e.key.toLowerCase())
  })

  window.addEventListener('keyup', (e) => {
    keys.delete(e.key.toLowerCase())
  })

  let hasFocus = false

  document.addEventListener('pointerlockchange', () => {
    hasFocus = !!document.pointerLockElement
  })

  window.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || !hasFocus) return
    keys.add(' ')
  })

  window.addEventListener('mouseup', (e) => {
    if (e.button !== 0) return
    keys.delete(' ')
  })

  window.addEventListener('click', (e) => {
    if (e.button !== 0 || !hasFocus) return
    justPressed.add(' ')
  })
}

export function isMovementKeyDown() {
  return (
    keys.has('w') || keys.has('arrowup') ||
    keys.has('s') || keys.has('arrowdown') ||
    keys.has('a') || keys.has('arrowleft') ||
    keys.has('d') || keys.has('arrowright')
  )
}

export const controllerInputSystem = (world: World, _delta: number) => {
  initKeyboardListeners()

  if (gameStore.getState().allowMovement) {
    if (justPressed.has(' ')) {
      gameStore.getState().nextLevel()
    }
    moveEntities(world)
  }

  justPressed = new Set([])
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
    const speed = 0.75
    const lInvel = { x: _moveVec.x * speed, y: 0, z: _moveVec.z * speed }
    phys.current.setLinvel(lInvel, true)
  }
}
