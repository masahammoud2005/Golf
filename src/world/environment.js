import { addTrees } from './trees'
import { addBunkers } from './bunkers'
import { addPalmTrees } from '../objects/palmTree'

function addEnvironment(scene) {

  const trees = addTrees(scene)
  const bunkers = addBunkers(scene)

  const palms =
    addPalmTrees(scene)

  return {
    trees,
    bunkers,
    palms
  }
}

export default addEnvironment