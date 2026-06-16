import { createWorld } from './createWorld'
import { createSystems } from './createSystems'
import { createInput } from './createInput'
import { setupDaySystem } from '../systems/daySystem'

export function initGame(deps) {

  const world = createWorld(deps.scene)
  const day = setupDaySystem({
    scene: deps.scene,
    birds: world.birds || [],
    sunLight: deps.sunLight,
    ambientLight: deps.ambientLight,
    textures: deps.textures,
  })

  const { input, keys } = createInput({ ...deps, setDay: day.setDay })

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