import * as THREE from 'three'
import { playHitSound } from './soundSystem'
import { addStroke } from './gameSystem'

import { gameState } from '../game/state'

const velocity = new THREE.Vector3()
const COR = 0.8; // Efficiency of the hit
const BALL_MASS = 0.0459; 
const BAT_MASS = 0.5;

function shoot(params) {
  if (gameState.locked || gameState.isMoving) return;
  gameState.isMoving = true;

  const batVelocity = params.power; 
  
  // Mass ratio factor
  const massRatio = BALL_MASS / BAT_MASS;
  
  // Physics-based velocity calculation
  // v_ball
  const v0 = batVelocity * ((1 + COR) / (1 + massRatio));

  const launchAngle = params.angle * (Math.PI / 180);
  const directionAngle = params.direction * (Math.PI / 180);

  const horizontalVelocity = v0 * Math.cos(launchAngle);

  velocity.set(
    Math.cos(directionAngle) * horizontalVelocity,
    v0 * Math.sin(launchAngle),
    Math.sin(directionAngle) * horizontalVelocity
  );

   if (velocity.y < 0) {
    velocity.y = Math.abs(velocity.y);
  } 

  playHitSound();
  addStroke();
}

export {
  velocity,
  shoot
}