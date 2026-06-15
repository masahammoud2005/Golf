import { getTerrain } from '../../game/terrain/terrainSystem'

export function updateTerrainVisuals({
  params,
  palms,
  trees,
  flowers,
  bunkers,
  water,
  groundMaterial,
  grassTexture,
  sandTexture,
  woodTexture,
  previousTerrainRef
}) {

  const terrainType = params.terrain
  const terrain = getTerrain()

  // =========================
  // 🎨 Ground texture
  // =========================
  if (previousTerrainRef.current !== terrainType) {
    previousTerrainRef.current = terrainType

    const textures = {
      grass: grassTexture,
      sand: sandTexture,
      smooth: woodTexture
    }

    groundMaterial.map = textures[terrainType]
    groundMaterial.needsUpdate = true
  }

  // =========================
  // 🌳 HIDE EVERYTHING FIRST (IMPORTANT FIX)
  // =========================
  trees?.forEach(t => (t.visible = false))
  palms?.forEach(p => (p.visible = false))
  flowers?.forEach(f => (f.visible = false))
  bunkers?.forEach(b => (b.visible = false))

  // =========================
  // 🌿 GRASS MODE
  // =========================
  if (terrainType === 'grass') {
    trees?.forEach(t => (t.visible = true))
    flowers?.forEach(f => (f.visible = true))
    bunkers?.forEach(b => (b.visible = true))
  }

  // =========================
  // 🏖️ SAND MODE
  // =========================
  if (terrainType === 'sand') {
    palms?.forEach(p => (p.visible = true))
    bunkers?.forEach(b => (b.visible = true))
  }

  // =========================
  // 🪵 SMOOTH MODE
  // =========================
  if (terrainType === 'smooth') {
    // غالباً لا أشجار ولا زينة
    // ممكن بس أرض نظيفة
  }

  // =========================
  // 🌊 WATER
  // =========================
  if (water) {
  const shouldShowWater =
    terrainType !== 'smooth' && terrain.hasWater

  water.visible = shouldShowWater
}
  return terrain
}