import * as THREE from 'three'

import './styles/style.css'

import {
  scene,
  morningTexture,
  noonTexture,
  sunsetTexture,
  nightTexture
} from './core/scene'

import renderer from './core/renderer'
import camera from './core/camera'
import { ambientLight, sunLight } from './core/lights'
import controls from './core/controls'

import params from './controls/gui'

import './utils/resize'

import addEnvironment from './world/environment'
import createWater from './world/water'
import createBoundaries from './world/boundaries'
import addFlowers from './world/flowers'

import ground from './objects/ground'
import golfBall from './objects/golfBall'
import hole from './objects/hole'
import arrowHelper from './objects/directionArrow'
import { flagGroup, flag } from './objects/flag'
import createBirds from './objects/birds'
import Bat from './objects/bat'

import updatePhysics from './physics/physicsSystem'
import updateArrow from './systems/arrowSystem'
import { updateCamera, updateCameraMovement, cameraShake } from './systems/cameraSystem'
import { checkHole } from './systems/holeSystem'
import resetGame from './systems/resetSystem'
import { velocity, shoot } from './systems/launchSystem'
import updateFlag from './systems/flagSystem'
import {checkTreeCollision, checkBoundaryCollision} from './systems/collisionSystem'
import checkWaterCollision from './systems/waterSystem'
import updateTrajectory from './systems/trajectorySystem'
import { initAudio } from './systems/soundSystem'
import { keys, initializeInput } from './systems/inputSystem';
import updateAim from './systems/aimSystem'

import updatePowerBar from './ui/powerBar'
import updateWindIndicator from './ui/windIndicator'

initAudio(camera)

scene.add(
  ground,
  golfBall,
  hole,
  arrowHelper,
  flagGroup,
  ambientLight,
  sunLight
)

createBoundaries(scene)
addFlowers(scene)

function setTimeOfDay(key) {

  switch (key) {

    case '1':
      sunLight.position.set(-20, 15, 10);
      scene.background = morningTexture;
      sunLight.intensity = 0.8;
      ambientLight.intensity = 0.4;
      birds.forEach(b => b.visible = true);
      break;

    case '2':
      sunLight.position.set(0, 30, 0);
      scene.background = noonTexture;
      sunLight.intensity = 1.2;
      ambientLight.intensity = 0.6;
      birds.forEach(b => b.visible = true);
      break;

    case '3':
      sunLight.position.set(20, 10, -10);
      scene.background = sunsetTexture;
      sunLight.intensity = 0.5;
      ambientLight.intensity = 0.3;
      birds.forEach(b => b.visible = true);
      break;

    case '4':
      sunLight.position.set(0, 5, 0);
      scene.background = nightTexture;
      sunLight.intensity = 0.15;
      ambientLight.intensity = 0.1;
      birds.forEach(b => b.visible = false);
      break;
  }
}

const { trees, bunkers } = addEnvironment(scene)
const { water, waterTexture } = createWater(scene)
const birds = createBirds(scene)
const batInstance = new Bat()
scene.add(batInstance.mesh)

// ===================== GAME ACTIONS =====================

params.shoot = () => {
  shoot(params)
  cameraShake(camera)
}

params.reset = () => {
  resetGame(golfBall, velocity, camera)
}

let powerDirection = 1;

// ===================== CAMERA / TRAJECTORY =====================

const cameraOffset = new THREE.Vector3()

const trajectoryMaterial =
  new THREE.LineDashedMaterial({
    color: 'white',
    dashSize: 0.3,
    gapSize: 0.2
  })

const trajectoryLine =
  new THREE.Line(
    new THREE.BufferGeometry(),
    trajectoryMaterial
  )

const arrowDirection = new THREE.Vector3()

scene.add(trajectoryLine)
const input = initializeInput( params, shoot, cameraShake, camera, setTimeOfDay );

// ===================== ANIMATION LOOP =====================
const currentWindVector = new THREE.Vector3();
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate)
  const deltaTime = clock.getDelta();

  updateCameraMovement(
    deltaTime,
    camera,
    controls,
    keys
  );

  updateAim(
    deltaTime,
    params,
    keys
  );

  const wX = params.windX !== undefined ? params.windX : (params.wind || 0);
  const wZ = params.windZ !== undefined ? params.windZ : 0;
  currentWindVector.set(wX, 0, wZ);
  
  updatePhysics(
    golfBall,
    velocity,
    currentWindVector,
    params.spin,
    bunkers
  )

  checkTreeCollision(golfBall, velocity, trees)
  checkBoundaryCollision(golfBall, velocity)
  checkWaterCollision(golfBall, water, velocity, scene)

  updateArrow(arrowHelper, golfBall, params)
  if (!input.isFreeCamera()) {
    updateCamera(camera, cameraOffset, golfBall);
  }

  controls.update()

  checkHole(golfBall, hole, velocity)

  updateTrajectory(trajectoryLine, params, golfBall)

  trajectoryLine.computeLineDistances()

  trajectoryLine.visible = velocity.length() < 0.01
  arrowHelper.visible = velocity.length() < 0.01

  waterTexture.offset.x += 0.001
  waterTexture.offset.y += 0.0005

  if (input.isCharging()) {

    params.power += powerDirection * deltaTime * 10

    if (params.power >= 100) powerDirection = -1
    if (params.power <= 1) powerDirection = 1
  }

  if (input.isDecreasing()) {

    params.power -= powerDirection * deltaTime * 10

    if (params.power >= 100) powerDirection = -1
    if (params.power <= 1) powerDirection = 1
  }

  // BIRDS SYSTEM (clean inline)
  birds.forEach((bird) => {

    bird.position.x += bird.userData.speed

    bird.position.z += Math.sin(Date.now() * 0.001) * 0.01

    const flap = Math.sin(Date.now() * 0.015) * 0.8

    bird.userData.leftWing.rotation.z = flap
    bird.userData.rightWing.rotation.z = -flap

    bird.rotation.y = Math.PI

    if (bird.position.x > 80) {
      bird.position.x = -80
    }
  })


  // === UPDATE BAT POSITION & ANGLE ===
if (batInstance && batInstance.mesh) {
  batInstance.mesh.position.copy(golfBall.position)
  
  batInstance.mesh.rotation.y = -params.direction * Math.PI / 180

  batInstance.mesh.visible = trajectoryLine.visible
  arrowHelper.visible = trajectoryLine.visible
}

  updatePowerBar(params.power)
  updateWindIndicator(params.wind)

  renderer.render(scene, camera)
}

animate()