import {
  hideWinMessage
} from '../ui/winMessage'
import {
  resetWinState
} from './holeSystem'
import { gameState } from '../game/state'
import {resetStrokes} from './gameSystem';

function resetGame(
  golfBall,
  velocity,
  camera
) {

  gameState.locked = false

  gameState.isMoving = false

  gameState.won = false

  golfBall.visible = true

  golfBall.scale.set(1, 1, 1)

  golfBall.position.set(
    0,
    0.2,
    0
  )

  velocity.set(0, 0, 0)

  camera.position.set(
    0,
    5,
    10
  )
  resetStrokes()

  hideWinMessage()
  resetWinState()
}

export default resetGame