function updateAim(
  deltaTime,
  params,
  keys
) {
  const rotationSpeed = 60 * deltaTime;
  const angleSpeed = 30 * deltaTime;

  if (keys.arrowleft) {
    params.direction -= rotationSpeed;
  }

  if (keys.arrowright) {
    params.direction += rotationSpeed;
  }

  params.direction =
    (params.direction + 360) % 360;

  if (keys.arrowup) {
    params.angle += angleSpeed;
  }

  if (keys.arrowdown) {
    params.angle -= angleSpeed;
  }

  params.angle = Math.max(
    0,
    Math.min(90, params.angle)
  );
}

export default updateAim;