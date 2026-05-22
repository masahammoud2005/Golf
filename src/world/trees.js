import createTree from '../objects/tree'

function addTrees(scene) {

  const trees = []

  const count = 40
  const range = 90

  for (let i = 0; i < count; i++) {

    const x =
      (Math.random() - 0.5) * range

    const z =
      (Math.random() - 0.5) * range

      const nearWater =

  Math.sqrt(
    (x + 12) ** 2 +
    (z - 10) ** 2
  ) < 8

    const nearStart =
      Math.abs(x) < 12 &&
      Math.abs(z) < 12

    const nearHole =
      Math.abs(x - 5) < 8 &&
      Math.abs(z) < 8

    if (nearStart || nearHole || nearWater)
      continue

    const tree = createTree(x, z)

    trees.push(tree)

    scene.add(tree)
  }

  return trees
}

export {
  addTrees
}