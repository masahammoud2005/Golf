import * as THREE from 'three'

function updateArrow(arrowHelper, golfBall, params) {

  const angle = params.direction * Math.PI / 180

  const dir = new THREE.Vector3(
    Math.cos(angle),
    0,
    Math.sin(angle)
  )

  arrowHelper.setDirection(dir)
  arrowHelper.position.copy(golfBall.position)
}

export default updateArrow