function updateBirds(birds) {

  birds.forEach((bird) => {

    bird.position.x += bird.userData.speed

    bird.position.z +=
      Math.sin(Date.now() * 0.001) * 0.01

    const flap =
      Math.sin(Date.now() * 0.015) * 0.8

    bird.userData.leftWing.rotation.z = flap
    bird.userData.rightWing.rotation.z = -flap

    bird.rotation.y = Math.PI

    if (bird.position.x > 80) {
      bird.position.x = -80
    }
  })
}

export default updateBirds