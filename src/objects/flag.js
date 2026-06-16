import * as THREE from 'three'

const flagGroup = new THREE.Group()

const poleGeometry = new THREE.CylinderGeometry(0.03, 0.03, 4, 16)
const poleMaterial = new THREE.MeshStandardMaterial({ color: 'white' })
const pole = new THREE.Mesh(poleGeometry, poleMaterial)
pole.position.y = 2
flagGroup.add(pole)

const flagGeometry = new THREE.PlaneGeometry(0.6, 0.3, 20, 10)

flagGeometry.translate(0.3, 0, 0)

const flagMaterial = new THREE.MeshStandardMaterial({
  color: 'red',
  side: THREE.DoubleSide
})
const flag = new THREE.Mesh(flagGeometry, flagMaterial)

flag.position.set(0, 3.5, 0)

flagGroup.add(pole)
flagGroup.add(flag)

flagGroup.position.set(5, 0, 0)

export {
  flagGroup,
  flag
}