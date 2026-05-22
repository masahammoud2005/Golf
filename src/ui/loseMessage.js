function showLoseMessage() {

  const message =
    document.getElementById(
      'lose-message'
    )

  message.style.display = 'block'
}

function hideLoseMessage() {

  const message =
    document.getElementById(
      'lose-message'
    )

  message.style.display = 'none'
}

export {
  showLoseMessage,
  hideLoseMessage
}