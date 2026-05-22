import * as THREE from 'three'
import { gameState } from '../game/state'

const gravity = -0.0098

function updatePhysics(
  golfBall,
  velocity,
  wind,
  spin,
  bunkers,
) {

  velocity.y += gravity
  velocity.x += wind * 0.0001
  velocity.z += spin * 0.00005

  golfBall.position.add(velocity)

  const limit = 49
  const GROUND_Y = 0.2
  const EPSILON = 0.01

  if (
    golfBall.position.x > limit ||
    golfBall.position.x < -limit
  ) {

    velocity.x = 0

    golfBall.position.x =
      THREE.MathUtils.clamp(
        golfBall.position.x,
        -limit,
        limit
      )
  }

  if (
    golfBall.position.z > limit ||
    golfBall.position.z < -limit
  ) {

    velocity.z = 0

    golfBall.position.z =
      THREE.MathUtils.clamp(
        golfBall.position.z,
        -limit,
        limit
      )
  }

  let inBunker = false

  bunkers.forEach((bunker) => {

    const distance =
      golfBall.position.distanceTo(
        bunker.position
      )

    if (distance < 1.8) {

      inBunker = true
    }
  })

  if (golfBall.position.y <= GROUND_Y + EPSILON && velocity.y < 0) {

    golfBall.position.y = GROUND_Y

    velocity.y *= inBunker
      ? -0.2
      : -0.6
    if (inBunker) {

      velocity.x *= 0.92
      velocity.z *= 0.92

    } else {

      velocity.x *= 0.99
      velocity.z *= 0.99
    }

    if (Math.abs(velocity.y) < 0.03) {
      velocity.y = 0
    }
  }

  if (velocity.length() < 0.001) {
    velocity.set(0, 0, 0)
    gameState.isMoving = false
  }

  const isMoving =
    Math.abs(velocity.x) > 0.001 ||
    Math.abs(velocity.y) > 0.001 ||
    Math.abs(velocity.z) > 0.001

  if (!isMoving && golfBall.position.y === GROUND_Y) {
    velocity.set(0, 0, 0)
  }
}

export default updatePhysics