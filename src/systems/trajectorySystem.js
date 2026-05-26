import * as THREE from 'three'
import { gameState } from '../game/state'
import { PHYS_CONSTANTS, BALL_AREA } from '../physics/constants'

const Cd = 0.25;

function updateTrajectory(
  line,
  params,
  golfBall
) {

  if (gameState.locked) return

  const points = []

  const direction =
    params.direction * Math.PI / 180

  const launchAngle =
    params.angle * Math.PI / 180

  const v0 =
    params.power * 0.65

  const horizontalVelocity =
    v0 * Math.cos(launchAngle)

  let vSim = new THREE.Vector3(
    Math.cos(direction) * horizontalVelocity,
    v0 * Math.sin(launchAngle),
    Math.sin(direction) * horizontalVelocity
  )

  let pSim =
    new THREE.Vector3().copy(golfBall.position)

  const windVector =
    new THREE.Vector3(params.windX || params.wind || 0, 0, params.windZ || 0);

  const backspin =
    params.spin || 0;

  const Cl = 
    Math.min(0.35, (backspin * 0.0001));

  const dt = 0.05;

  for (let i = 0; i < 60; i++) {

    points.push(
      new THREE.Vector3().copy(pSim)
    )

    const relativeVel = new THREE.Vector3().copy(vSim).sub(windVector);

    const relSpeed = relativeVel.length();

    const dragForce = new THREE.Vector3();

    const liftForce = new THREE.Vector3();

    if (relSpeed > 0) {
      // قوة السحب
      const dragMagnitude = 0.5 * Cd * PHYS_CONSTANTS.RHO * BALL_AREA * relSpeed * relSpeed;
      dragForce.copy(relativeVel).normalize().multiplyScalar(-dragMagnitude);

      // قوة الرفع (Magnus Effect)
      const liftMagnitude = 0.5 * Cl * PHYS_CONSTANTS.RHO * BALL_AREA * relSpeed * relSpeed;

      const headingHorizontal = new THREE.Vector3(relativeVel.x, 0, relativeVel.z).normalize();

      liftForce.set(-headingHorizontal.z, 0, headingHorizontal.x).cross(relativeVel).normalize().multiplyScalar(liftMagnitude);

      if (liftForce.y < 0) liftForce.y *= -1;
    }
    const totalAcc = new THREE.Vector3(0, -PHYS_CONSTANTS.g, 0);

    totalAcc.addScaledVector(dragForce, 1 / PHYS_CONSTANTS.BALL_MASS);
    totalAcc.addScaledVector(liftForce, 1 / PHYS_CONSTANTS.BALL_MASS);

    
    vSim.addScaledVector(totalAcc, dt);
    pSim.addScaledVector(vSim, dt);

    if (pSim.y <= PHYS_CONSTANTS.GROUND_Y) {
      pSim.y = PHYS_CONSTANTS.GROUND_Y;
      points.push(new THREE.Vector3().copy(pSim));
      break;
    }
  
  }

  line.geometry.setFromPoints(points)
}

export default updateTrajectory