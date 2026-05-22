import * as THREE from 'three'

function createBirds(scene) {

  const birds = []

  for (let i = 0; i < 8; i++) {

    const bird =
      new THREE.Group()

    const body =
      new THREE.Mesh(

        new THREE.SphereGeometry(
          0.12,
          8,
          8
        ),

        new THREE.MeshStandardMaterial({
          color: '#111111'
        })
      )

    const rightWing =
      new THREE.Mesh(

        new THREE.BoxGeometry(
          0.35,
          0.02,
          0.12
        ),

        new THREE.MeshStandardMaterial({
          color: '#111111'
        })
      )

    rightWing.position.x = 0.18

    const leftWing =
      new THREE.Mesh(

        new THREE.BoxGeometry(
          0.35,
          0.02,
          0.12
        ),

        new THREE.MeshStandardMaterial({
          color: '#111111'
        })
      )

    leftWing.position.x = -0.18

    bird.add(body)
    bird.add(rightWing)
    bird.add(leftWing)

    bird.position.set(
      Math.random() * 120 - 60,
      8 + Math.random() * 5,
      Math.random() * 120 - 60
    )

    bird.userData.speed =
      0.03 + Math.random() * 0.03

    bird.userData.leftWing =
      leftWing

    bird.userData.rightWing =
      rightWing

    birds.push(bird)

    scene.add(bird)
  }

  return birds
}

export default createBirds