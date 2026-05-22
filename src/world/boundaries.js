import * as THREE from 'three'

function createBoundaries(scene) {

  const size = 100
  const height = 2.5
  const thickness = 0.2


  const textureLoader = new THREE.TextureLoader()
  const fenceTexture = textureLoader.load('/textures/fence.jpg')

  fenceTexture.colorSpace = THREE.SRGBColorSpace
  fenceTexture.wrapS = THREE.RepeatWrapping
  fenceTexture.wrapT = THREE.RepeatWrapping

  fenceTexture.repeat.set(10, 1)
  fenceTexture.anisotropy = 16

  const material = new THREE.MeshStandardMaterial({
    map: fenceTexture,
    roughness: 0.8,
    metalness: 0.1
  })

  const group = new THREE.Group()

  function createPost(x, z) {

    const postGeometry =
      new THREE.BoxGeometry(0.5, 3, 0.5)

    const postMaterial =
      new THREE.MeshStandardMaterial({
        color: '#3a2a1d'
      })

    const post = new THREE.Mesh(
      postGeometry,
      postMaterial
    )

    post.position.set(x, 1.5, z)

    post.castShadow = true

    group.add(post)
  }

  // North
  const north = new THREE.Mesh(
    new THREE.BoxGeometry(size, height, thickness),
    material
  )
  north.position.set(0, height / 2, -size / 2)

  // South
  const south = north.clone()
  south.position.set(0, height / 2, size / 2)

  // East
  const east = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, size),
    material
  )
  east.position.set(size / 2, height / 2, 0)

  // West
  const west = east.clone()
  west.position.set(-size / 2, height / 2, 0)

  group.add(north, south, east, west)

  const spacing = 10
  const half = size / 2

  for (let i = -half; i <= half; i += spacing) {

    // North side
    createPost(i, -half)

    // South side
    createPost(i, half)

    // East side
    createPost(half, i)

    // West side
    createPost(-half, i)
  }

  scene.add(group)

  return group
}

export default createBoundaries