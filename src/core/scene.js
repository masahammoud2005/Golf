import * as THREE from 'three'

const scene = new THREE.Scene()

const textureLoader =
  new THREE.TextureLoader()

const morningTexture =
  textureLoader.load(
    '/textures/sky_morning.jpg'
  )

const noonTexture =
  textureLoader.load(
    '/textures/sky_noon.jpg'
  )

const sunsetTexture =
  textureLoader.load(
    '/textures/sky_sunset.jpg'
  )

const nightTexture =
  textureLoader.load(
    '/textures/sky_night.jpg'
  )

scene.background =
  morningTexture

export {
  scene,
  morningTexture,
  noonTexture,
  sunsetTexture,
  nightTexture
}