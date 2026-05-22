function checkBoundaryCollision(golfBall, velocity) {

  const limit = 50
  const bounce = 0.6

  if (golfBall.position.x > limit) {
    golfBall.position.x = limit
    velocity.x *= -bounce
  }

  if (golfBall.position.x < -limit) {
    golfBall.position.x = -limit
    velocity.x *= -bounce
  }

  if (golfBall.position.z > limit) {
    golfBall.position.z = limit
    velocity.z *= -bounce
  }

  if (golfBall.position.z < -limit) {
    golfBall.position.z = -limit
    velocity.z *= -bounce
  }
}

export default checkBoundaryCollision