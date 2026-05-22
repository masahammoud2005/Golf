function updateFlag(
  flag,
  wind
) {

  const time = Date.now() * 0.01

  flag.rotation.y =
    wind * 0.05

  flag.rotation.z =
    Math.sin(time)
    * 0.08
    * Math.abs(wind) * 0.1

}

export default updateFlag