function setupInput({ shoot, params, cameraShake, camera, state }) {

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') state.charging = true
  })

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {

      state.charging = false
      shoot(params)
      cameraShake(camera)
    }
  })
}

export default setupInput