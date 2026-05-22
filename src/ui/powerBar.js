function updatePowerBar(power) {

  const powerBar =
    document.getElementById(
      'power-bar'
    )

  powerBar.style.width =
    `${power}%`
}

export default updatePowerBar