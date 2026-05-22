import * as THREE from 'three'

const textureLoader = new THREE.TextureLoader()

const grassTexture =
  textureLoader.load('/textures/grass.jpg')

  grassTexture.colorSpace = THREE.SRGBColorSpace

grassTexture.wrapS = THREE.RepeatWrapping
grassTexture.wrapT = THREE.RepeatWrapping

grassTexture.repeat.set(20, 20)
grassTexture.anisotropy = 16

const geometry = new THREE.PlaneGeometry(100, 100)

const material = new THREE.MeshStandardMaterial({
  map: grassTexture
})

const ground = new THREE.Mesh(
  geometry,
  material
)

ground.rotation.x = -Math.PI / 2

ground.receiveShadow = true

export default ground

