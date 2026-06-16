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
        sunLight.position.set(-10, 12, 6)
        sunLight.color.setHex(0xfff1da)
        ambientLight.intensity = 0.4
        ambientLight.color && ambientLight.color.setHex(0xfffbf2)
        showBirds(true)
        break

      case '2':
        scene.background = textures.noon
        sunLight.intensity = 1.2
        sunLight.position.set(0, 40, 0)
        sunLight.color.setHex(0xffffff)
        ambientLight.intensity = 0.6
        ambientLight.color && ambientLight.color.setHex(0xffffff)
        showBirds(true)
        break

      case '3':
        scene.background = textures.sunset
        sunLight.intensity = 0.6
        sunLight.position.set(12, 8, -6)
        sunLight.color.setHex(0xffcc99)
        ambientLight.intensity = 0.3
        ambientLight.color && ambientLight.color.setHex(0xffefe6)
        showBirds(true)
        break

      case '4':
        scene.background = textures.night
        sunLight.intensity = 0.15
        sunLight.position.set(-6, 6, -8)
        sunLight.color.setHex(0x99bbff)
        ambientLight.intensity = 0.1
        ambientLight.color && ambientLight.color.setHex(0x8899aa)
        showBirds(false)
        break
    }
  }

  return { setDay }
}