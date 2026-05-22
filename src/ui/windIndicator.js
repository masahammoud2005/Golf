function updateWindIndicator(wind) {

  const indicator =
    document.getElementById(
      'wind-indicator'
    )

  indicator.innerText =
    `Wind: ${wind}`
}

export default updateWindIndicator