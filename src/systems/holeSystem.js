import {
  showWinMessage
} from '../ui/winMessage'

import {
  gameState
} from '../game/state'
import { playHoleSound } from "../systems/soundSystem";
import { resetStrokes } from './gameSystem';

let holeAnimation = null

function checkHole(
  golfBall,
  hole,
  velocity
) {

  if (gameState.won) return

  const distance =
    golfBall.position.distanceTo(
      hole.position
    )

  if (distance < 0.5) {

    gameState.won = true

    gameState.locked = true

    velocity.set(0, 0, 0)

    playHoleSound()

    animateBallInHole(golfBall)

    showWinMessage()
  }
}

function animateBallInHole(golfBall) {

  holeAnimation = setInterval(() => {

    golfBall.position.y -= 0.03

    golfBall.scale.multiplyScalar(0.96)

    if (golfBall.position.y < -0.5) {

      clearInterval(holeAnimation)

      golfBall.visible = false
    }

  }, 16)
}

function resetWinState() {

  gameState.won = false
  resetStrokes()

  clearInterval(holeAnimation)

}

export {
  checkHole,
  resetWinState
}