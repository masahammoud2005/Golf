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
      const normal = golfBall.position.clone().sub(tree.position).normalize()

      velocity.x = normal.x * 0.7
      velocity.z = normal.z * 0.7    }
  })
}

export default checkTreeCollision