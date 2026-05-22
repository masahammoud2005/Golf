import updateStrokeCounter from '../ui/strokeCounter'

let strokes = 0

function addStroke() {

  strokes++

updateStrokeCounter(strokes)
}

export {
  addStroke
}