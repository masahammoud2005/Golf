import { addTrees } from './trees'
import { addBunkers } from './bunkers'

function addEnvironment(scene) {

  const trees = addTrees(scene)
  const bunkers = addBunkers(scene)

  return {
    trees,
    bunkers
  }
}

export default addEnvironment