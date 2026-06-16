import * as THREE from 'three'
import createSplash from '../effects/waterSplash'
import { gameState } from '../game/state'
import { showLoseMessage, hideLoseMessage } from '../ui/loseMessage'
import { resetStrokes } from './gameSystem'
import { getTerrain } from '../game/terrain/terrainSystem'

let hasLost = false
let splashTriggered = false 

function checkWaterCollision(golfBall, water, velocity, scene) {
  const terrain = getTerrain()

  if (!terrain.hasWater || !water) return false

  const withinX =
    golfBall.position.x > water.position.x - 3.2 &&
    golfBall.position.x < water.position.x + 3.2

  const withinZ =
    golfBall.position.z > water.position.z - 3.2 &&
    golfBall.position.z < water.position.z + 3.2

  if (withinX && withinZ && golfBall.position.y <= water.position.y + 0.2) {
    
    velocity.set(0, 0, 0)
    gameState.isMoving = false

    if (!splashTriggered) {
      const splashPosition = new THREE.Vector3(
        golfBall.position.x,
        water.position.y + 0.05,
        golfBall.position.z
      )
      createSplash(scene, splashPosition)
      splashTriggered = true 
    }

    if (!hasLost) {
      hasLost = true

      golfBall.visible = false 

      showLoseMessage()

      setTimeout(() => {

        golfBall.position.set(0, 0.2, 0)
        
        golfBall.visible = true 

        hideLoseMessage()
        hasLost = false
        splashTriggered = false 
      }, 3000)

      resetStrokes()
    }

    return true 
  }

  if (golfBall.position.y > water.position.y + 0.2) {
    golfBall.visible = true
    splashTriggered = false
  }

  return false
}

export default checkWaterCollision