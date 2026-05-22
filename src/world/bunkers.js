import * as THREE from 'three'


function addBunkers(scene) {

const bunkers = []

  const geometry =
    new THREE.CircleGeometry(
      2,
      32
    )

  const material =
    new THREE.MeshStandardMaterial({
      color: '#D2B48C'
    })

  const bunker = new THREE.Mesh(
    geometry,
    material
  )

  bunker.rotation.x = -Math.PI / 2

  bunker.position.set(
    3,
    0.01,
    4
  )

  bunkers.push(bunker)
  scene.add(bunker)

  return bunkers
}

export {
  addBunkers,
}