import * as THREE from 'three'

function createWater(scene) {

  const textureLoader =
    new THREE.TextureLoader()

  const waterTexture =
    textureLoader.load(
      '/textures/water.jpg'
    )

  waterTexture.colorSpace =
    THREE.SRGBColorSpace

  waterTexture.wrapS =
    THREE.RepeatWrapping

  waterTexture.wrapT =
    THREE.RepeatWrapping

  waterTexture.repeat.set(4, 4)

  const geometry =
    new THREE.CircleGeometry(
      6,
      64
    )

  const material =
    new THREE.MeshStandardMaterial({

      map: waterTexture,
      side: THREE.DoubleSide,

      transparent: true,
      opacity: 0.85,

      roughness: 0.2,
      metalness: 0.6
    })

  const water = new THREE.Mesh(
    geometry,
    material
  )

  water.rotation.x = -Math.PI / 2

  water.position.set(
    -12,
    0.02,
    10
  )

  scene.add(water)

  return {
    water,
    waterTexture
  }
}

export default createWater