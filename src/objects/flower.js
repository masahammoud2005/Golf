import * as THREE from 'three'

function createFlower(x, z) {

  const flower = new THREE.Group()

  const colors = [
    '#ff69b4',
    '#ff0000',
    '#ff7f50',
    '#ff1493',
    '#ffa500',
  ]

  const randomColor =
    colors[
    Math.floor(
      Math.random() * colors.length
    )
    ]

  const stem = new THREE.Mesh(

    new THREE.CylinderGeometry(
      0.02,
      0.02,
      0.3,
      8
    ),

    new THREE.MeshStandardMaterial({
      color: 'green'
    })
  )

  stem.position.y = 0.15
  const flowerHead = new THREE.Group()

  const center = new THREE.Mesh(

    new THREE.SphereGeometry(
      0.04,
      16,
      16
    ),

    new THREE.MeshStandardMaterial({
      color: '#ffd166'
    })
  )

  flowerHead.add(center)

  for (let i = 0; i < 6; i++) {

    const petal = new THREE.Mesh(

      new THREE.SphereGeometry(
        0.05,
        16,
        16
      ),

      new THREE.MeshStandardMaterial({

        color: randomColor,

        roughness: 0.7
      })
    )

    const angle =
      (i / 6) * Math.PI * 2

    petal.position.set(
      Math.cos(angle) * 0.07,
      0,
      Math.sin(angle) * 0.07
    )

    flowerHead.add(petal)
  }

  flowerHead.position.y = 0.35

  flower.add(flowerHead)

  flower.add(stem)

  flower.position.set(x, 0, z)

  return flower
}

export default createFlower