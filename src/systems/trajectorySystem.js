import * as THREE from 'three'
import { gameState } from '../game/state'

function updateTrajectory(
  line,
  params,
  golfBall
) {

  if (gameState.locked) return

  const points = []

  const direction =
    params.direction * Math.PI / 180

  const launchAngle =
    params.angle * Math.PI / 180

  let velocityX =
    Math.cos(direction)
    * Math.cos(launchAngle)
    * params.power * 0.02

  let velocityY =
    Math.sin(launchAngle)
    * params.power * 0.02

  let velocityZ =
    Math.sin(direction)
    * Math.cos(launchAngle)
    * params.power * 0.02

  let x = golfBall.position.x
  let y = golfBall.position.y
  let z = golfBall.position.z

  for (let i = 0; i < 60; i++) {

    points.push(
      new THREE.Vector3(x, y, z)
    )

    velocityY += -0.0098

    x += velocityX
    y += velocityY
    z += velocityZ

    if (y <= 0.2) break
  }

  line.geometry.setFromPoints(points)
}

export default updateTrajectory