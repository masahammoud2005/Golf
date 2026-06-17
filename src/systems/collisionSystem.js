import * as THREE from 'three'
import { PHYS_CONSTANTS } from '../physics/constants'
import { gameState } from '../game/state'
import { showLoseMessage, hideLoseMessage } from '../ui/loseMessage'
import { resetStrokes } from './gameSystem'

let hasLost = false

export function checkTreeCollision(golfBall, velocity, trees) {
  if (!trees) return

  trees.forEach((tree) => {

    const dx = golfBall.position.x - tree.position.x
    const dz = golfBall.position.z - tree.position.z
    const horizontalDistance = Math.sqrt(dx * dx + dz * dz)

    if (horizontalDistance < 0.3 && golfBall.position.y < 1.6) {
      const normal = (new THREE.Vector3(dx, 0, dz)).normalize()

      velocity.x = normal.x * 3.0
      velocity.z = normal.z * 3.0

      golfBall.position.x = tree.position.x + normal.x * 0.5
      golfBall.position.z = tree.position.z + normal.z * 0.5
    }
  })
}

export function checkPalmCollision(golfBall, velocity, palms) {
  if (!palms) return

  palms.forEach((palm) => {

    const dx = golfBall.position.x - palm.position.x
    const dz = golfBall.position.z - palm.position.z
    const horizontalDistance = Math.sqrt(dx * dx + dz * dz)

    if (horizontalDistance < 0.3 && golfBall.position.y < 7) {
      const normal = (new THREE.Vector3(dx, 0, dz)).normalize()

      velocity.x = normal.x * 3.0
      velocity.z = normal.z * 3.0

      golfBall.position.x = palm.position.x + normal.x * 0.5
      golfBall.position.z = palm.position.z + normal.z * 0.5
    }
  })
}

export function checkLeavesInteraction(golfBall, velocity, trees) {
  if (!trees || trees.length === 0) return false

  for (let i = 0; i < trees.length; i++) {
    const tree = trees[i]

    const dx = golfBall.position.x - tree.position.x
    const dz = golfBall.position.z - tree.position.z
    const horizontalDistance = Math.sqrt(dx * dx + dz * dz)
    const ballY = golfBall.position.y

    if (ballY >= 1.6 && ballY <= 4.2) {

      const heightFactor = (4.2 - ballY) / 2.6
      const maxLeafRadius = 1.4 * heightFactor

      if (horizontalDistance <= maxLeafRadius) {

        velocity.x *= 0.8
        velocity.z *= 0.8

        if (velocity.y < 0) {
          velocity.y = -0.5
        } else {
          velocity.y *= 0.7
        }

        return true
      }
    }
  }
  return false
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

  if (golfBall.position.x >= limit) {
    if (golfBall.position.y > wallHeight) { handleLoss(); return }
    golfBall.position.x = limit
    velocity.x *= -bounce
  }
  if (golfBall.position.x <= -limit) {
    if (golfBall.position.y > wallHeight) { handleLoss(); return }
    golfBall.position.x = -limit
    velocity.x *= -bounce
  }
  if (golfBall.position.z >= limit) {
    if (golfBall.position.y > wallHeight) { handleLoss(); return }
    golfBall.position.z = limit
    velocity.z *= -bounce
  }
  if (golfBall.position.z <= -limit) {
    if (golfBall.position.y > wallHeight) { handleLoss(); return }
    golfBall.position.z = -limit
    velocity.z *= -bounce
  }
}