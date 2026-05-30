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
import updateCamera from './systems/cameraSystem'
import { checkHole } from './systems/holeSystem'
import resetGame from './systems/resetSystem'
import { velocity, shoot } from './systems/launchSystem'
import updateFlag from './systems/flagSystem'
import checkTreeCollision from './systems/collisionSystem'
import checkBoundaryCollision from './systems/boundaryCollision'
import checkWaterCollision from './systems/waterSystem'
import updateTrajectory from './systems/trajectorySystem'
import cameraShake from './systems/cameraShake'
import { initAudio } from './systems/soundSystem'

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

// ===================== INPUT =====================

let charging = false
let powerDirection = 1

const keys = { w: false, a: false, s: false, d: false };
window.addEventListener('keydown', (e) => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', (e) => keys[e.key.toLowerCase()] = false);

window.addEventListener('keydown', (event) => {

  const key = event.key

  if (key === '1') {
    sunLight.position.set(-20, 15, 10)
    scene.background = morningTexture
    sunLight.intensity = 0.8
    ambientLight.intensity = 0.4
    birds.forEach(b => b.visible = true)
  }

  if (key === '2') {
    sunLight.position.set(0, 30, 0)
    scene.background = noonTexture
    sunLight.intensity = 1.2
    ambientLight.intensity = 0.6
    birds.forEach(b => b.visible = true)
  }

  if (key === '3') {
    sunLight.position.set(20, 10, -10)
    scene.background = sunsetTexture
    sunLight.intensity = 0.5
    ambientLight.intensity = 0.3
    birds.forEach(b => b.visible = true)
  }

  if (key === '4') {
    sunLight.position.set(0, 5, 0)
    scene.background = nightTexture
    sunLight.intensity = 0.15
    ambientLight.intensity = 0.1
    birds.forEach(b => b.visible = false)
  }

  if (event.code === 'Space') {
    charging = true
  }
})

window.addEventListener('keyup', (event) => {

  if (event.code === 'Space') {
    charging = false
    shoot(params)
    cameraShake(camera)
  }
})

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

// ===================== ANIMATION LOOP =====================
const currentWindVector = new THREE.Vector3();
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate)

  const deltaTime = clock.getDelta();
  const moveSpeed = 10 * deltaTime;

  if (keys.w) controls.target.z -= moveSpeed;
  if (keys.s) controls.target.z += moveSpeed;
  if (keys.a) controls.target.x -= moveSpeed;
  if (keys.d) controls.target.x += moveSpeed;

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
  updateCamera(camera, cameraOffset, golfBall)

if (velocity.length() < 0.01 && !keys.w && !keys.s && !keys.a && !keys.d) {
    controls.target.copy(golfBall.position);
}
  controls.update()

  checkHole(golfBall, hole, velocity)

  updateTrajectory(trajectoryLine, params, golfBall)

  trajectoryLine.computeLineDistances()

  trajectoryLine.visible = velocity.length() < 0.01
  arrowHelper.visible = velocity.length() < 0.01

  waterTexture.offset.x += 0.001
  waterTexture.offset.y += 0.0005

  if (charging) {

    params.power += powerDirection * 1.5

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