function cameraShake(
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

export default cameraShake