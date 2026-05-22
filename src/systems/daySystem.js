function setupDaySystem({
  scene,
  birds,
  sunLight,
  ambientLight,
  textures
}) {

  window.addEventListener('keydown', (event) => {

    const key = event.key

    const showBirds = (v) =>
      birds.forEach(b => b.visible = v)

    if (key === '1') {
      scene.background = textures.morning
      sunLight.intensity = 0.8
      ambientLight.intensity = 0.4
      showBirds(true)
    }

    if (key === '2') {
      scene.background = textures.noon
      sunLight.intensity = 1.2
      ambientLight.intensity = 0.6
      showBirds(true)
    }

    if (key === '3') {
      scene.background = textures.sunset
      sunLight.intensity = 0.5
      ambientLight.intensity = 0.3
      showBirds(true)
    }

    if (key === '4') {
      scene.background = textures.night
      sunLight.intensity = 0.15
      ambientLight.intensity = 0.1
      showBirds(false)
    }
  })
}

export default setupDaySystem