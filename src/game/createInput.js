import { initializeInput, keys } from '../systems/inputSystem'

export function createInput(deps) {

  const {
    params,
    shoot,
    cameraShake,
    camera,
    setDay = () => {}
  } = deps

  const input = initializeInput(
    params,
    shoot,
    cameraShake,
    camera,
    setDay
  )

  return { input, keys }
}