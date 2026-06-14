import { createWorld } from './createWorld'
import { createSystems } from './createSystems'
import { createInput } from './createInput'

export function initGame(deps) {

  const world = createWorld(deps.scene)
  
  const { input, keys } = createInput(deps)
  const systems = createSystems({
    ...deps,
    ...world,
    keys,
  })

  function update(deltaTime) {
    systems.update(deltaTime, input)
  }

  function reset() {
    systems.resetGame(
      world.golfBall,
      systems.velocity,
      deps.camera
    )
  }

  return {
    update,
    input,
    reset,
    world,
    systems
  }
}