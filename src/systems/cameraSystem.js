import { gameState } from "../game/state"
import * as THREE from 'three'

export function updateCamera(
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

export function updateCameraMovement(
  deltaTime,
  camera,
  controls,
  keys
) {
  const moveSpeed = 10 * deltaTime;

  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);

  forward.y = 0;
  forward.normalize();

  const right = new THREE.Vector3();
  right.crossVectors(
    forward,
    new THREE.Vector3(0, 1, 0)
  );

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
}

export function cameraShake(
  camera,
  intensity = 0.15,
  duration = 200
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