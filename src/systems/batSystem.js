export function updateBat(
  bat,
  golfBall,
  params,
  trajectoryLine,
  arrowHelper
) {
  if (!bat || !bat.mesh) return

  bat.mesh.visible = trajectoryLine.visible
  arrowHelper.visible = trajectoryLine.visible

  if (!bat.mesh.visible) return

  const currentRotation = -params.direction * (Math.PI / 180)

  bat.update(golfBall.position, currentRotation)

  const elevationRotation = params.angle * (Math.PI / 180)

  bat.mesh.rotation.order = 'YXZ'

  bat.mesh.rotation.x = -elevationRotation
}