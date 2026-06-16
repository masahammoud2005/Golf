export const GRAPHICS_CONFIG = {
  CAMERA: {
    FOV: 75,
    NEAR: 0.1,
    FAR: 1000,

    START_X: 0,
    START_Y: 5,
    START_Z: 10,
    MIN_HEIGHT: 1,
  },

  CAMERA_FOLLOW: {
    OFFSET_X: 8,
    OFFSET_Y: 5,
    OFFSET_Z: 8,

    LERP_FACTOR: 0.05,
  },

  CAMERA_MOVEMENT: {
    SPEED: 10,
  },

  CAMERA_SHAKE: {
    INTENSITY: 0.15,
    DURATION: 200,
  },

  SHADOW_MAP_SIZE: 2048,

  MAX_PIXEL_RATIO: 2,
}