import * as THREE from 'three'

const loader = new THREE.TextureLoader()

export const grassTexture =
  loader.load('/textures/grass.jpg')

export const sandTexture =
  loader.load('/textures/sand.jpg')

export const woodTexture =
  loader.load('/textures/wood.jpg')

grassTexture.colorSpace = THREE.SRGBColorSpace

grassTexture.wrapS = THREE.RepeatWrapping
grassTexture.wrapT = THREE.RepeatWrapping
grassTexture.repeat.set(20, 20)

sandTexture.wrapS = THREE.RepeatWrapping
sandTexture.wrapT = THREE.RepeatWrapping
sandTexture.repeat.set(20, 20)

woodTexture.wrapS = THREE.RepeatWrapping
woodTexture.wrapT = THREE.RepeatWrapping
woodTexture.repeat.set(20, 20)

grassTexture.anisotropy = 16

const geometry = new THREE.PlaneGeometry(100, 100)

export const groundMaterial =
  new THREE.MeshStandardMaterial({
    map: grassTexture
  })

const ground =
  new THREE.Mesh(
    geometry,
    groundMaterial
  )

ground.rotation.x = -Math.PI / 2

ground.receiveShadow = true

export default ground

