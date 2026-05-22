import * as THREE from 'three'
import { playHitSound } from './soundSystem'
import { addStroke } from './gameSystem'

import {
  gameState
} from '../game/state'

const velocity = new THREE.Vector3()

function shoot(params) {

  if (gameState.locked) return

  if (gameState.isMoving) return

  gameState.isMoving = true


  const angle =
    params.direction * Math.PI / 180

  const launchAngle =
    params.angle * Math.PI / 180

  const horizontalPower =
    Math.cos(launchAngle)
    * params.power * 0.02

  const verticalPower =
    Math.sin(launchAngle)
    * params.power * 0.02

  velocity.set(
    Math.cos(angle) * horizontalPower,
    verticalPower,
    Math.sin(angle) * horizontalPower
  )

  playHitSound()
  addStroke()
}

export {
  velocity,
  shoot
}