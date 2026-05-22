import { gameState } from "../game/state"

function updateCamera(
  camera,
  cameraOffset,
  golfBall
) {

  if (gameState.locked) return

  cameraOffset.set(
    golfBall.position.x + 8,
    golfBall.position.y + 5,
    golfBall.position.z + 8
  )

  camera.position.lerp(
    cameraOffset,
    0.05
  )

}

export default updateCamera