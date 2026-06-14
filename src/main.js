import * as THREE from 'three'
import './styles/style.css'
import renderer from './core/renderer'
import camera from './core/camera'
import controls from './core/controls'
import { ambientLight, sunLight } from './core/lights'
import params from './controls/gui'
import { scene, morningTexture, noonTexture, sunsetTexture, nightTexture } from './core/scene'
import './utils/resize'
import { initGame } from './game/initGame'
import { initAudio } from './systems/soundSystem'
import { shoot } from './systems/launchSystem'
import { cameraShake } from './systems/cameraSystem'

const clock = new THREE.Clock()

initAudio(camera)

scene.add(ambientLight, sunLight)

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

params.shoot = () => {
  shoot(params, params.ballMass)
  cameraShake(camera)
}

params.reset = () => {
  game.reset()
}

function animate() {
  requestAnimationFrame(animate)

  const deltaTime = clock.getDelta()

  game.update(deltaTime)

  renderer.render(scene, camera)
}

animate()