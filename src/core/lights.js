import * as THREE from 'three'

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)

const sunLight = new THREE.DirectionalLight(0xffffff, 1)

sunLight.position.set(10, 20, 10)

sunLight.castShadow = true

sunLight.shadow.mapSize.width = 2048
sunLight.shadow.mapSize.height = 2048

sunLight.shadow.camera.near = 0.5
sunLight.shadow.camera.far = 100

sunLight.shadow.camera.left = -50
sunLight.shadow.camera.right = 50
sunLight.shadow.camera.top = 50
sunLight.shadow.camera.bottom = -50

export {
  ambientLight,
  sunLight
}