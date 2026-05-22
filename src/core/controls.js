import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import camera from './camera'
import renderer from './renderer'

const controls = new OrbitControls(
  camera,
  renderer.domElement
)

controls.enableDamping = true
controls.dampingFactor = 0.05
controls.enablePan = true
controls.enableRotate = true
controls.enableZoom = true
controls.enabled = true

controls.minPolarAngle = 0
controls.maxPolarAngle = Math.PI

controls.target.set(0, 0.2, 0)

export default controls