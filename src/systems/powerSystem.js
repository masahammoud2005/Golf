export function updatePower(
  params,
  input,
  deltaTime,
  powerState
) {

  if (input.isCharging()) {

    params.power +=
      powerState.direction *
      deltaTime *
      5
  }

  if (input.isDecreasing()) {

    params.power -=
      powerState.direction *
      deltaTime *
      5
  }

  if (params.power >= 100) {
    params.power = 100
    powerState.direction = -1
  }

  if (params.power <= 1) {
    params.power = 1
    powerState.direction = 1
  }
}