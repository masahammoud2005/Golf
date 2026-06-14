// import * as THREE from 'three'
// import './styles/style.css'
// import {
//   scene,
//   morningTexture,
//   noonTexture,
//   sunsetTexture,
//   nightTexture
// } from './core/scene'
// import renderer from './core/renderer'
// import camera from './core/camera'
// import { ambientLight, sunLight } from './core/lights'
// import controls from './core/controls'
// import params from './controls/gui'
// import './utils/resize'
// import addEnvironment from './world/environment'
// import createWater from './world/water'
// import createBoundaries from './world/boundaries'
// import addFlowers from './world/flowers'
// import ground from './objects/ground'
// import golfBall from './objects/golfBall'
// import hole from './objects/hole'
// import arrowHelper from './objects/directionArrow'
// import { flagGroup, flag } from './objects/flag'
// import createBirds from './objects/birds'
// import Bat from './objects/bat'
// import updatePhysics from './physics/physicsSystem'
// import updateArrow from './systems/arrowSystem'
// import { updateCamera, updateCameraMovement, cameraShake } from './systems/cameraSystem'
// import { checkHole } from './systems/holeSystem'
// import resetGame from './systems/resetSystem'
// import { velocity, shoot } from './systems/launchSystem'
// import updateFlag from './systems/flagSystem'
// import { checkTreeCollision, checkBoundaryCollision } from './systems/collisionSystem'
// import checkWaterCollision from './systems/waterSystem'
// import updateTrajectory from './systems/trajectorySystem'
// import { initAudio } from './systems/soundSystem'
// import { keys, initializeInput } from './systems/inputSystem';
// import updateAim from './systems/aimSystem'
// import updateBirds from './systems/birdsSystem'
// import updatePowerBar from './ui/powerBar'
// import updateWindIndicator from './ui/windIndicator'
// import { updatePower } from './systems/powerSystem'
// import { updateBat } from './systems/batSystem'
// import setupDaySystem from './systems/daySystem'

// initAudio(camera)

// scene.add(
//   ground,
//   golfBall,
//   hole,
//   arrowHelper,
//   flagGroup,
//   ambientLight,
//   sunLight
// )

// createBoundaries(scene)
// addFlowers(scene)

// const { trees, bunkers } = addEnvironment(scene)
// const { water, waterTexture } = createWater(scene)
// const batInstance = new Bat()

// const birds = createBirds(scene)

// const { setDay } = setupDaySystem({
//   scene,
//   birds,
//   sunLight,
//   ambientLight,
//   textures: {
//     morning: morningTexture,
//     noon: noonTexture,
//     sunset: sunsetTexture,
//     night: nightTexture
//   }
// })

// scene.add(batInstance.mesh)

// // ===================== GAME ACTIONS =====================

// params.shoot = () => {
//   shoot(params)
//   cameraShake(camera)
// }

// params.reset = () => {
//   resetGame(golfBall, velocity, camera)
// }

// const powerState = { direction: 1 }
// // ===================== CAMERA / TRAJECTORY =====================

// const cameraOffset = new THREE.Vector3()

// const trajectoryMaterial =
//   new THREE.LineDashedMaterial({
//     color: 'white',
//     dashSize: 0.3,
//     gapSize: 0.2
//   })

// const trajectoryLine =
//   new THREE.Line(
//     new THREE.BufferGeometry(),
//     trajectoryMaterial
//   )

// scene.add(trajectoryLine)
// const input = initializeInput(
//   params,
//   shoot,
//   cameraShake,
//   camera,
//   setDay
// )
// // ===================== ANIMATION LOOP =====================
// const currentWindVector = new THREE.Vector3();
// const clock = new THREE.Clock();

// function animate() {
//   requestAnimationFrame(animate)
//   const deltaTime = clock.getDelta();

//   updateCameraMovement(
//     deltaTime,
//     camera,
//     controls,
//     keys
//   );

//   updateFlag(
//     flag,
//     params.wind
//   )

//   updateAim(
//     deltaTime,
//     params,
//     keys
//   );

//   const windX = params.windX ?? params.wind ?? 0;
//   const wZ = params.windZ !== undefined ? params.windZ : 0;
//   currentWindVector.set(wX, 0, wZ);

//   updatePhysics(
//     golfBall,
//     velocity,
//     currentWindVector,
//     params.spin,
//     bunkers
//   )

//   checkTreeCollision(golfBall, velocity, trees)
//   checkBoundaryCollision(golfBall, velocity)
//   checkWaterCollision(golfBall, water, velocity, scene)

//   updateArrow(arrowHelper, golfBall, params)
//   if (!input.isFreeCamera()) {
//     updateCamera(camera, cameraOffset, golfBall);
//   }

//   controls.update()

//   checkHole(golfBall, hole, velocity)

//   updateTrajectory(trajectoryLine, params, golfBall)

//   trajectoryLine.computeLineDistances()

//   trajectoryLine.visible = velocity.length() < 0.01
//   arrowHelper.visible = velocity.length() < 0.01

//   waterTexture.offset.x += 0.001
//   waterTexture.offset.y += 0.0005

//   updatePower(
//     params,
//     input,
//     deltaTime,
//     powerState
//   )

//   // BIRDS SYSTEM (clean inline)
//   updateBirds(birds)


//   // === UPDATE BAT POSITION & ANGLE ===
//   updateBat(
//     batInstance,
//     golfBall,
//     params,
//     trajectoryLine,
//     arrowHelper
//   )

//   updatePowerBar(params.power)
//   updateWindIndicator(params.wind)

//   renderer.render(scene, camera)
// }

// animate()

import * as THREE from 'three'
import './styles/style.css'

import renderer from './core/renderer'
import camera from './core/camera'
import controls from './core/controls'
import { ambientLight, sunLight } from './core/lights'
import params from './controls/gui'
import {
  scene,
  morningTexture,
  noonTexture,
  sunsetTexture,
  nightTexture
} from './core/scene'

import './utils/resize'

// game bootstrap
import { initGame } from './game/initGame'

// audio (إذا بدك تتركه هون عادي)
import { initAudio } from './systems/soundSystem'

// input and launch
import { shoot } from './systems/launchSystem'
import { cameraShake } from './systems/cameraSystem'

// clock
const clock = new THREE.Clock()

// init audio
initAudio(camera)

scene.add(ambientLight, sunLight)

// ===================== TRAJECTORY LINE =====================

const trajectoryMaterial = new THREE.LineDashedMaterial({
  color: 'white',
  dashSize: 0.3,
  gapSize: 0.2
})

const trajectoryLine = new THREE.Line(
  new THREE.BufferGeometry(),
  trajectoryMaterial
)

scene.add(trajectoryLine)

// ===================== INIT GAME =====================

const game = initGame({
  scene,
  camera,
  controls,
  params,
  sunLight,
  ambientLight,
  shoot,
  cameraShake,
  trajectoryLine,

  textures: {
    morning: morningTexture,
    noon: noonTexture,
    sunset: sunsetTexture,
    night: nightTexture,
  },
})

// Wire GUI buttons to game actions
params.shoot = () => {
  shoot(params)
  cameraShake(camera)
}

params.reset = () => {
  game.reset()
}

// ===================== ANIMATION LOOP =====================

function animate() {
  requestAnimationFrame(animate)

  const deltaTime = clock.getDelta()

  game.update(deltaTime)

  renderer.render(scene, camera)
}

animate()