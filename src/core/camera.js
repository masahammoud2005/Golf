import * as THREE from 'three'
import { GRAPHICS_CONFIG } from '../config/graphicsConfig'

const camera = new THREE.PerspectiveCamera(
  GRAPHICS_CONFIG.CAMERA.FOV,
  window.innerWidth / window.innerHeight,
  GRAPHICS_CONFIG.CAMERA.NEAR,
  GRAPHICS_CONFIG.CAMERA.FAR
)

camera.position.set(
  GRAPHICS_CONFIG.CAMERA.START_X,
  GRAPHICS_CONFIG.CAMERA.START_Y,
  GRAPHICS_CONFIG.CAMERA.START_Z
)

export default camera