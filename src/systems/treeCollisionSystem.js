function checkTreeCollision(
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

      velocity.x *= -0.7
      velocity.z *= -0.7
    }
  })
}

export default checkTreeCollision