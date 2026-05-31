import * as THREE from 'three'

function createTree(x, z) {

  const tree = new THREE.Group()

  const trunkGeometry =
    new THREE.CylinderGeometry(
      0.12,
      0.18,
      3,
      12
    )

  const trunkMaterial =
    new THREE.MeshStandardMaterial({
      color: '#6b3e26'
    })

  const trunk = new THREE.Mesh(
    trunkGeometry,
    trunkMaterial
  )

  trunk.position.y = 0.6

  const leavesMaterial =
    new THREE.MeshStandardMaterial({
      color: '#1f7a3a'
    })

  const layer1 = new THREE.Mesh(
    new THREE.ConeGeometry(
      1.4,
      1.5,
      16
    ),
    leavesMaterial
  )

  layer1.position.y = 2.4

  const layer2 = new THREE.Mesh(
    new THREE.ConeGeometry(
      1.2,
      1.3,
      16
    ),
    leavesMaterial
  )

  layer2.position.y = 3

  const layer3 = new THREE.Mesh(
    new THREE.ConeGeometry(
      1,
      1.1,
      16
    ),
    leavesMaterial
  )

  layer3.position.y = 3.5

  trunk.castShadow = true
  trunk.receiveShadow = true

  layer1.castShadow = true
  layer1.receiveShadow = true

  layer2.castShadow = true
  layer2.receiveShadow = true

  layer3.castShadow = true
  layer3.receiveShadow = true

  tree.add(trunk)

  tree.add(layer1)
  tree.add(layer2)
  tree.add(layer3)

  tree.position.set(x, 0, z)

  return tree
}

export default createTree