import { gameState } from "../game/state"
import * as THREE from 'three'
import { GRAPHICS_CONFIG } from '../config/graphicsConfig'
import { PHYS_CONSTANTS } from '../physics/constants'

export function updateCamera(
  camera,
  cameraOffset,
  golfBall
) {

  if (gameState.locked) return

  cameraOffset.set(
    golfBall.position.x +
    GRAPHICS_CONFIG.CAMERA_FOLLOW.OFFSET_X,

    golfBall.position.y +
    GRAPHICS_CONFIG.CAMERA_FOLLOW.OFFSET_Y,

    golfBall.position.z +
    GRAPHICS_CONFIG.CAMERA_FOLLOW.OFFSET_Z
  )

  // prevent camera target going below ground
  const minCameraY = PHYS_CONSTANTS.GROUND_Y + GRAPHICS_CONFIG.CAMERA.MIN_HEIGHT
  if (cameraOffset.y < minCameraY) cameraOffset.y = minCameraY

  camera.position.lerp(
    cameraOffset,
    GRAPHICS_CONFIG.CAMERA_FOLLOW.LERP_FACTOR
  )

}
const WORLD_UP =
  new THREE.Vector3(0, 1, 0)

export function updateCameraMovement(
  deltaTime,
  camera,
  controls,
  keys
) {

  const moveSpeed =
    GRAPHICS_CONFIG.CAMERA_MOVEMENT.SPEED
    * deltaTime

  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);

  forward.y = 0;
  forward.normalize();

  const right = new THREE.Vector3();
  right.crossVectors(
    forward,
    WORLD_UP
  )

  right.normalize();

  if (keys.w) {
    camera.position.addScaledVector(
      forward,
      moveSpeed
    );
    controls.target.addScaledVector(
      forward,
      moveSpeed
    );
  }

  if (keys.s) {
    camera.position.addScaledVector(
      forward,
      -moveSpeed
    );
    controls.target.addScaledVector(
      forward,
      -moveSpeed
    );
  }

  if (keys.a) {
    camera.position.addScaledVector(
      right,
      -moveSpeed
    );
    controls.target.addScaledVector(
      right,
      -moveSpeed
    );
  }

  if (keys.d) {
    camera.position.addScaledVector(
      right,
      moveSpeed
    );
    controls.target.addScaledVector(
      right,
      moveSpeed
    );
  }

  // clamp camera and target above ground
  const minY = PHYS_CONSTANTS.GROUND_Y + GRAPHICS_CONFIG.CAMERA.MIN_HEIGHT
  if (camera.position.y < minY) camera.position.y = minY
  if (controls.target.y < minY) controls.target.y = minY
}

export function cameraShake(
  camera,
  intensity = GRAPHICS_CONFIG.CAMERA_SHAKE.INTENSITY,
  duration = GRAPHICS_CONFIG.CAMERA_SHAKE.DURATION
) {

  const startX = camera.position.x
  const startY = camera.position.y
  const startZ = camera.position.z

  const startTime = Date.now()

  function shake() {

    const elapsed =
      Date.now() - startTime

    if (elapsed < duration) {

      camera.position.x =
        startX +
        (Math.random() - 0.5)
        * intensity

      camera.position.y =
        startY +
        (Math.random() - 0.5)
        * intensity

      camera.position.z =
        startZ +
        (Math.random() - 0.5)
        * intensity

      requestAnimationFrame(shake)

    } else {

      camera.position.set(
        startX,
        startY,
        startZ
      )
    }
  }

  shake()
}