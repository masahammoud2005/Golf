import * as THREE from 'three'

function createSplash(scene, position) {

  const geometry =
    new THREE.RingGeometry(
      0.2,
      0.8,
      32
    )

  const material =
    new THREE.MeshBasicMaterial({

      color: 'white',

      transparent: true,
      opacity: 0.8,

      side: THREE.DoubleSide
    })

  const splash = new THREE.Mesh(
    geometry,
    material
  )

  splash.rotation.x = -Math.PI / 2

  splash.position.copy(position)

  scene.add(splash)

  let scale = 1

  function animateSplash() {

    scale += 0.05

    splash.scale.set(scale, scale, scale)

    splash.material.opacity -= 0.03

    if (splash.material.opacity <= 0) {

      scene.remove(splash)

      return
    }

    requestAnimationFrame(
      animateSplash
    )
  }

  animateSplash()
}

export default createSplash