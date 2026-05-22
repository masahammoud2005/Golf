import * as THREE from 'three'

const geometry = new THREE.CylinderGeometry(
  0.3,
  0.3,
  0.1,
  32
)

const material = new THREE.MeshStandardMaterial({
  color: 'black'
})

const hole = new THREE.Mesh(
  geometry,
  material
)

hole.position.set(5, -0.05, 0)

export default hole