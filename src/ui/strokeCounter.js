function updateStrokeCounter(strokes) {

  const counter =
    document.getElementById(
      'stroke-counter'
    )

  counter.innerText =
    `Strokes: ${strokes}`
}

export default updateStrokeCounter