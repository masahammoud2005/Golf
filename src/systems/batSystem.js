export function updateBat(
  batInstance,
  golfBall,
  params,
  trajectoryLine,
  arrowHelper
) {

  if (!batInstance?.mesh) return

  batInstance.mesh.position.copy(
    golfBall.position
  )

  batInstance.mesh.rotation.y =
    -params.direction *
    Math.PI / 180

  batInstance.mesh.visible =
    trajectoryLine.visible

  arrowHelper.visible =
    trajectoryLine.visible
}