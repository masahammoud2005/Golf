import * as THREE from 'three'
import createSplash from '../effects/waterSplash'

import {
  showLoseMessage,
  hideLoseMessage
} from '../ui/loseMessage'
import { resetStrokes } from './gameSystem'
import { getTerrain } from '../game/terrain/terrainSystem'

let hasLost = false

function checkWaterCollision(
  golfBall,
  water,
  velocity,
  scene
) {
  const terrain = getTerrain()

  if (!terrain.hasWater) {
    return
  }

  if (hasLost) return
  const withinX =

    golfBall.position.x >
    water.position.x - 3

    &&

    golfBall.position.x <
    water.position.x + 3

  const withinZ =

    golfBall.position.z >
    water.position.z - 3

    &&

    golfBall.position.z <
    water.position.z + 3

  if (withinX && withinZ) {

    hasLost = true

    const splashPosition = new THREE.Vector3(
      golfBall.position.x,
      water.position.y + 0.05,
      golfBall.position.z
    )

    golfBall.position.y = -1

    velocity.set(0, 0, 0)

    createSplash(
      scene,
      splashPosition
    )

    showLoseMessage()

    setTimeout(() => {

      golfBall.position.set(
        0,
        0.2,
        0
      )

      hideLoseMessage()

      hasLost = false

    }, 3000)
    resetStrokes();
  }
}

export default checkWaterCollision