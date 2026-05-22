import * as THREE from 'three'

const geometry =
  new THREE.SphereGeometry(
    0.2,
    64,
    64
  )

const material =
  new THREE.MeshStandardMaterial({

    color: '#ffffff',

    roughness: 0.6,
    metalness: 0.05
  })

const golfBall = new THREE.Mesh(
  geometry,
  material
)

golfBall.position.set(
  0,
  0.2,
  0
)

golfBall.castShadow = true

export default golfBall