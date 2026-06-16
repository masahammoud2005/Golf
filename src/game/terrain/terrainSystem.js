import { TERRAIN_TYPES } from './terrainTypes'

export const terrainState = {
  current: 'grass'
}

export function setTerrain(type) {
  terrainState.current = type
}

export function getTerrain() {
  return (
    TERRAIN_TYPES[terrainState.current]
    ||
    TERRAIN_TYPES.grass
  )
}