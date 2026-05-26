import * as THREE from 'three'
import { playHitSound } from './soundSystem'
import { addStroke } from './gameSystem'

import { gameState } from '../game/state'

const velocity = new THREE.Vector3()

function shoot(params) {

  if (gameState.locked) return

  if (gameState.isMoving) return

  gameState.isMoving = true


  const angle =
    params.direction * Math.PI / 180

  const launchAngle =
    params.angle * Math.PI / 180

  const v0 = params.power * 0.65

  const horizontalVelocity = v0 * Math.cos(launchAngle);


  velocity.set(
    Math.cos(angle) * horizontalVelocity,
    v0 * Math.sin(launchAngle),
    Math.sin(angle) * horizontalVelocity
  )

  if (velocity.y < 0) {
    velocity.y = Math.abs(velocity.y);
  } 
  
  playHitSound()
  addStroke()
}

export {
  velocity,
  shoot
}