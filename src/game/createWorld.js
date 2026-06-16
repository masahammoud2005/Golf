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
import Bat from '../objects/bat'
import { getTerrain } from '../game/terrain/terrainSystem'

export function createWorld(scene) {
  scene.add(
    ground,
    golfBall,
    hole,
    arrowHelper,
    flagGroup
  )

  const batInstance = new Bat()
  scene.add(batInstance.mesh)

  createBoundaries(scene)
  const flowers = addFlowers(scene)

  const { trees, bunkers, palms } = addEnvironment(scene)
  const { water, waterTexture } = createWater(scene)
  const birds = createBirds(scene)
  const terrain = getTerrain()

  if (terrain.treeType === 'palm') {
    // spawn palm trees near water
  }

  if (terrain.treeType === 'smooth') {
    // remove trees or replace with logs
  }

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
    flowers,
    palms,
    bat: batInstance  
  }
}