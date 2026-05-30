import updateStrokeCounter from '../ui/strokeCounter'

let strokes = 0

function addStroke() {

  strokes++

  updateStrokeCounter(strokes)
}

function resetStrokes() {

  strokes = 0
  updateStrokeCounter(strokes)
}

export {
  addStroke,
  resetStrokes
}