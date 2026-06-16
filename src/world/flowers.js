import createFlower from '../objects/flower'

function addFlowers(scene) {

  const flowers = []

  const count = 80
  const range = 90

  for (let i = 0; i < count; i++) {

    const x = (Math.random() - 0.5) * range
    const z = (Math.random() - 0.5) * range

    const nearWater =
      Math.sqrt(
        (x + 12) ** 2 +
        (z - 10) ** 2
      ) < 8

    if (
      (Math.abs(x) < 10 && Math.abs(z) < 10) ||
      nearWater
    ) continue

    const flower = createFlower(x, z)

    scene.add(flower)
    flowers.push(flower)   // 👈 مهم
  }

  return flowers            // 👈 أهم خطوة
}

export default addFlowers