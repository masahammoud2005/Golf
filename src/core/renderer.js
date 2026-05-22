import * as THREE from 'three'

const renderer = new THREE.WebGLRenderer({
  antialias: true
})

renderer.setSize(window.innerWidth, window.innerHeight)

renderer.shadowMap.enabled = true

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
)

document
  .getElementById('app')
  .appendChild(renderer.domElement)
  
export default renderer