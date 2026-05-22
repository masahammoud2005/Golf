function showWinMessage() {

  const winMessage =
    document.getElementById(
      'win-message'
    )

  winMessage.style.display =
    'block'
}

function hideWinMessage() {

  const winMessage =
    document.getElementById(
      'win-message'
    )

  winMessage.style.display =
    'none'
}

export {
  showWinMessage,
  hideWinMessage
}