import * as THREE from 'three';
import { gameState } from '../game/state';
import { BALL_TYPES } from '../config/ballTypes';
import { PHYS_CONSTANTS } from '../physics/constants';
import { calculateAerodynamicForces } from '../physics/aeroForces';

const BAT_MASS = 0.5;
const DT = 0.05; // Time step for simulation

function updateTrajectory(line, params, golfBall) {
  const ballData = BALL_TYPES[params.ballType];
  const massRatio = ballData.mass / BAT_MASS;
  const COR = ballData.cor;
  const BALL_MASS = ballData.mass;

  if (gameState.locked || gameState.isMoving) {
    return;
  }

  line.visible = true;
  const points = [];

  const direction = params.direction * (Math.PI / 180);
  const launchAngle = params.angle * (Math.PI / 180);
  const v0 = params.power *((1 + ballData.cor) / (1 + massRatio));

  const horizontalVelocity = v0 * Math.cos(launchAngle);

  let vSim = new THREE.Vector3(
    Math.cos(direction) * horizontalVelocity,
    v0 * Math.sin(launchAngle),
    Math.sin(direction) * horizontalVelocity
  );
  let pSim = new THREE.Vector3().copy(golfBall.position);

  const windVector = new THREE.Vector3(params.windX || params.wind || 0, 0, params.windZ || 0);
  const backspin = params.spin || 0;

  for (let i = 0; i < 60; i++) {

    points.push(new THREE.Vector3().copy(pSim));

    // 2. Calculate Forces
    const relativeVel = new THREE.Vector3().copy(vSim).sub(windVector);
    const relSpeed = relativeVel.length();

    const dragForce = new THREE.Vector3(0, 0, 0);
    const liftForce = new THREE.Vector3(0, 0, 0);

    if (relSpeed > 0.1) {
      const forces = calculateAerodynamicForces(vSim, windVector, backspin);
      dragForce.copy(forces.dragForce);
      liftForce.copy(forces.liftForce);
    }

    const totalAcc = new THREE.Vector3(0, -PHYS_CONSTANTS.g, 0);
    totalAcc.addScaledVector(dragForce, 1 / BALL_MASS);
    totalAcc.addScaledVector(liftForce, 1 / BALL_MASS);

    vSim.addScaledVector(totalAcc, DT);
    pSim.addScaledVector(vSim, DT);
    if (pSim.y <= PHYS_CONSTANTS.GROUND_Y) {
      pSim.y = PHYS_CONSTANTS.GROUND_Y;
      points.push(new THREE.Vector3().copy(pSim));
      break;
    }
  }

  line.geometry.setFromPoints(points);
  line.geometry.attributes.position.needsUpdate = true;
  line.geometry.setDrawRange(0, points.length);
}
export default updateTrajectory;