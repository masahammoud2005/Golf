import * as THREE from 'three'

import updatePhysics from '../physics/physicsSystem'
import updateArrow from '../systems/arrowSystem'
import { updateCamera, updateCameraMovement, cameraShake } from '../systems/cameraSystem'
import { checkHole } from '../systems/holeSystem'
import resetGame from '../systems/resetSystem'
import { shoot, velocity } from '../systems/launchSystem'
import updateFlag from '../systems/flagSystem'
import { checkTreeCollision, checkBoundaryCollision } from '../systems/collisionSystem'
import checkWaterCollision from '../systems/waterSystem'
import updateTrajectory from '../systems/trajectorySystem'
import updateAim from '../systems/aimSystem'
import updateBirds from '../systems/birdsSystem'
import { updatePower } from '../systems/powerSystem'
import { updateBat } from '../systems/batSystem'
import updatePowerBar from '../ui/powerBar'
import updateWindIndicator from '../ui/windIndicator'
import { BALL_TYPES } from '../config/ballTypes'

// ✅ terrain controller (الجديد)
import { updateTerrainVisuals } from './terrain/terrainController'

// textures
import {
  groundMaterial,
  grassTexture,
  sandTexture,
  woodTexture
} from '../objects/ground'

export function createSystems(deps) {

  const {
    camera,
    controls,
    keys,
    params,
    scene,
    golfBall,
    hole,
    palms,
    trees,
    flowers,
    bunkers,
    water,
    waterTexture,
    arrowHelper,
    trajectoryLine,
    batInstance,
    birds = [],
    flag,
  } = deps

  const cameraOffset = new THREE.Vector3()
  const powerState = { direction: 1 }

  // ✅ memory للتيرين (حتى ما يعيد كل frame)
  const previousTerrainRef = { current: params.terrain }

  function update(deltaTime, input) {

    const ballData = BALL_TYPES[params.ballType]

    updateCameraMovement(deltaTime, camera, controls, keys)
    updateAim(deltaTime, params, keys)

    // =============================
    // 🌍 TERRAIN SYSTEM (clean)
    // =============================
    updateTerrainVisuals({
      params,
      palms,
      trees,
      flowers,
      bunkers,
      water, 
      groundMaterial,
      grassTexture,
      sandTexture,
      woodTexture,
      previousTerrainRef
    })

    const wind = new THREE.Vector3(
      params.windX ?? params.wind ?? 0,
      0,
      params.windZ ?? 0
    )

    updatePhysics(
      golfBall,
      velocity,
      wind,
      params.spin,
      bunkers,
      ballData.mass
    )

    checkTreeCollision(golfBall, velocity, trees)
    checkBoundaryCollision(golfBall, velocity)
    checkWaterCollision(golfBall, water, velocity, scene)

    if (flag) updateFlag(flag, params.wind)

    if (arrowHelper) {
      updateArrow(arrowHelper, golfBall, params)
    }

    if (!input.isFreeCamera()) {
      updateCamera(camera, cameraOffset, golfBall)
    }

    controls.update()

    checkHole(golfBall, hole, velocity)

    if (trajectoryLine) {
      updateTrajectory(trajectoryLine, params, golfBall)
      trajectoryLine.computeLineDistances()
      trajectoryLine.visible = velocity.length() < 0.01
    }

    if (trajectoryLine && arrowHelper) {
      arrowHelper.visible = trajectoryLine.visible
    }

    if (waterTexture) {
      waterTexture.offset.x += 0.001
      waterTexture.offset.y += 0.0005
    }

    updatePower(params, input, deltaTime, powerState)

    if (birds.length) {
      updateBirds(birds)
    }

    if (batInstance) {
      updateBat(
        batInstance,
        golfBall,
        params,
        trajectoryLine,
        arrowHelper
      )
    }

    updatePowerBar(params.power)
    updateWindIndicator(params.wind)
  }

  return {
    update,
    resetGame: (g, v, c) => resetGame(g, v, c),
    cameraShake,
    shoot,
    velocity,
    cameraOffset,
  }
}