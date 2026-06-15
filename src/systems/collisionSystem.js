import { PHYS_CONSTANTS } from '../physics/constants'
import { gameState } from '../game/state'
import {
  showLoseMessage,
  hideLoseMessage
} from '../ui/loseMessage'
import { resetStrokes } from './gameSystem'

let hasLost = false

export function checkTreeCollision(
  golfBall,
  velocity,
  trees
) {

  trees.forEach((tree) => {

    const distance =
      golfBall.position.distanceTo(
        tree.position
      )

    if (distance < 0.8) {
      const normal = golfBall.position.clone().sub(tree.position).normalize()

      velocity.x = normal.x * 0.7
      velocity.z = normal.z * 0.7
    }
  })
}

export function checkBoundaryCollision(golfBall, velocity) {
  if (hasLost) return

  const limit = PHYS_CONSTANTS.BOUNDARY_LIMIT
  const bounce = 0.6
  const wallHeight = PHYS_CONSTANTS.BOUNDARY_HEIGHT

  const handleLoss = () => {
    hasLost = true
    velocity.set(0, 0, 0)
    gameState.isMoving = false

    showLoseMessage()

    setTimeout(() => {
      golfBall.position.set(0, 0.2, 0)
      hideLoseMessage()
      hasLost = false
    }, 3000)

    resetStrokes()
  }

  // X positive
  if (golfBall.position.x >= limit) {
    if (golfBall.position.y > wallHeight) {
      console.log('OUT OF BOUNDS - crossed east boundary above wall')
      handleLoss()
      return
    }

    golfBall.position.x = limit
    velocity.x *= -bounce
  }

  // X negative
  if (golfBall.position.x <= -limit) {
    if (golfBall.position.y > wallHeight) {
      console.log('OUT OF BOUNDS - crossed west boundary above wall')
      handleLoss()
      return
    }

    golfBall.position.x = -limit
    velocity.x *= -bounce
  }

  // Z positive
  if (golfBall.position.z >= limit) {
    if (golfBall.position.y > wallHeight) {
      console.log('OUT OF BOUNDS - crossed south boundary above wall')
      handleLoss()
      return
    }

    golfBall.position.z = limit
    velocity.z *= -bounce
  }

  // Z negative
  if (golfBall.position.z <= -limit) {
    if (golfBall.position.y > wallHeight) {
      console.log('OUT OF BOUNDS - crossed north boundary above wall')
      handleLoss()
      return
    }

    golfBall.position.z = -limit
    velocity.z *= -bounce
  }
}

