function updateWindIndicator(direction, strength) {
  const indicator = document.getElementById('wind-indicator');
  if (!indicator) return;

  if (strength === 0) {
    indicator.innerText = `Wind: Calm`;
  } else {
    indicator.innerText = `Wind: ${direction} (${strength})`;
  }
}

export default updateWindIndicator;