export const TERRAIN_TYPES = {

  grass: {
    name: 'Grass',
    friction: 0.15,
    bounce: 0.35,
    drag: 1.0,
    hasWater: true,
    treeType: 'normal'
  },

  sand: {
    name: 'Sand',
    friction: 0.6,
    bounce: 0.05,
    drag: 1.5,
    hasWater: true,
    treeType: 'palm'
  },

  smooth: {
    name: 'Smooth',
    friction: 0.05,
    bounce: 0.1,
    drag: 0.8,
    hasWater: false,
    treeType: 'wood'
  }

}