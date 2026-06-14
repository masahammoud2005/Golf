import addEnvironment from '../world/environment'
import createWater from '../world/water'
import createBoundaries from '../world/boundaries'
import addFlowers from '../world/flowers'

import ground from '../objects/ground'
import golfBall from '../objects/golfBall'
import hole from '../objects/hole'
import arrowHelper from '../objects/directionArrow'
import { flagGroup, flag } from '../objects/flag'
import createBirds from '../objects/birds'

export function createWorld(scene) {
  scene.add(
    ground,
    golfBall,
    hole,
    arrowHelper,
    flagGroup
  )

  createBoundaries(scene)
  addFlowers(scene)

  const { trees, bunkers } = addEnvironment(scene)
  const { water, waterTexture } = createWater(scene)
  const birds = createBirds(scene)

  return {
    golfBall,
    hole,
    arrowHelper,
    flagGroup,
    flag,
    trees,
    bunkers,
    birds,
    water,
    waterTexture,
  }
}