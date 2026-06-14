export function setupDaySystem({
  scene,
  birds,
  sunLight,
  ambientLight,
  textures
}) {

  const showBirds = (v) =>
    birds.forEach(b => (b.visible = v))

  function setDay(key) {

    switch (key) {

      case '1':
        scene.background = textures.morning
        sunLight.intensity = 0.8
        ambientLight.intensity = 0.4
        showBirds(true)
        break

      case '2':
        scene.background = textures.noon
        sunLight.intensity = 1.2
        ambientLight.intensity = 0.6
        showBirds(true)
        break

      case '3':
        scene.background = textures.sunset
        sunLight.intensity = 0.5
        ambientLight.intensity = 0.3
        showBirds(true)
        break

      case '4':
        scene.background = textures.night
        sunLight.intensity = 0.15
        ambientLight.intensity = 0.1
        showBirds(false)
        break
    }
  }

  return { setDay }
}