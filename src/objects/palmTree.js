import * as THREE from 'three'

export function addPalmTrees(scene) {

  const palms = []

  const count = 25
  const range = 90

  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.5, 6, 8)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b })

  const leafGeo = new THREE.PlaneGeometry(2.5, 0.6)
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2ecc71,
    side: THREE.DoubleSide
  })

  for (let i = 0; i < count; i++) {

    const x = (Math.random() - 0.5) * range
    const z = (Math.random() - 0.5) * range

    if (Math.abs(x) < 10 && Math.abs(z) < 10) continue

    const trunk = new THREE.Mesh(trunkGeo, trunkMat)
    trunk.position.set(x, 3, z)

    trunk.castShadow = true

    // 🌴 create leaves group
    const leavesGroup = new THREE.Group()

    const leafCount = 6

    for (let j = 0; j < leafCount; j++) {

      const leaf = new THREE.Mesh(leafGeo, leafMat)

      const angle = (j / leafCount) * Math.PI * 2

      leaf.position.set(
        Math.cos(angle) * 0.8,
        3.5,
        Math.sin(angle) * 0.8
      )

      leaf.rotation.x = -Math.PI / 3
      leaf.rotation.y = angle

      leaf.scale.y = 1.5

      leavesGroup.add(leaf)
    }

    trunk.add(leavesGroup)

    scene.add(trunk)
    palms.push(trunk)
  }

  return palms
}