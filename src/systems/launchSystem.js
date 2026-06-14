import * as THREE from 'three'
import { playHitSound } from './soundSystem'
import { addStroke } from './gameSystem'
import { BALL_TYPES } from '../config/ballTypes'
import { gameState } from '../game/state'

const velocity = new THREE.Vector3()
const COR = 0.8; // Efficiency of the hit
const BALL_MASS = 0.0459;
const BAT_MASS = 0.5;

function shoot(params, mass = 1) {

  if (gameState.locked || gameState.isMoving) return;
  gameState.isMoving = true;

  const batVelocity = params.power;

  const ballData =
    BALL_TYPES[
    params.ballType
    ]

  const massRatio =
    ballData.mass /
    BAT_MASS

  const v0 =
    batVelocity *
    (
      (1 + ballData.cor)
      /
      (1 + massRatio)
    )

  const launchAngle = params.angle * (Math.PI / 180);
  const directionAngle = params.direction * (Math.PI / 180);

  const horizontalVelocity = v0 * Math.cos(launchAngle);

  velocity.set(
    Math.cos(directionAngle) * horizontalVelocity,
    v0 * Math.sin(launchAngle),
    Math.sin(directionAngle) * horizontalVelocity
  );
  console.log(
    'launch speed =',
    velocity.length()
  )

  if (velocity.y < 0) {
    velocity.y = Math.abs(velocity.y);
  }
  console.log(
    params.ballType,
    ballData.mass,
    v0
  )

  playHitSound();
  addStroke();
}

export {
  velocity,
  shoot
}