import {
  hideWinMessage
} from '../ui/winMessage'
import {
  resetWinState
} from './holeSystem'
import { gameState } from '../game/state'
import { resetStrokes } from './gameSystem';
import { GRAPHICS_CONFIG }
  from '../config/graphicsConfig'

import { GAME_CONFIG }
  from '../config/gameConfig'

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
    GAME_CONFIG.BALL_START_POSITION.x,
    GAME_CONFIG.BALL_START_POSITION.y,
    GAME_CONFIG.BALL_START_POSITION.z
  )

  velocity.set(0, 0, 0)

  camera.position.set(
    GRAPHICS_CONFIG.CAMERA.START_X,
    GRAPHICS_CONFIG.CAMERA.START_Y,
    GRAPHICS_CONFIG.CAMERA.START_Z
  )

  resetStrokes()

  hideWinMessage()
  resetWinState()
}

export default resetGame