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
      velocity.z = normal.z * 0.7    }
  })
}

export function checkBoundaryCollision(golfBall, velocity) {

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
