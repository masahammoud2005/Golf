import * as THREE from 'three'

const direction = new THREE.Vector3(
  1,
  0,
  0
)

const origin = new THREE.Vector3(
  0,
  0.2,
  0
)

const length = 3

const color = 'Blue'

const arrowHelper = new THREE.ArrowHelper(
  direction,
  origin,
  length,
  color
)

export default arrowHelper