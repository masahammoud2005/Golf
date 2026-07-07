import * as THREE from 'three'
import { PHYS_CONSTANTS, BALL_AREA } from './constants'

const Cd = 0.25; 

export function calculateAerodynamicForces(velocity, windVector, backspin) {
    const dragForce = new THREE.Vector3();
    const liftForce = new THREE.Vector3();

    const relativeVel = new THREE.Vector3().copy(velocity).sub(windVector);
    const relSpeed = relativeVel.length();

if (relSpeed > 0) {
// Drag force calculation
    const dragMagnitude = 0.5 * Cd * PHYS_CONSTANTS.RHO * BALL_AREA * relSpeed * relSpeed;
    dragForce.copy(relativeVel).normalize().multiplyScalar(-dragMagnitude);
// Lift force calculation
    const Cl = Math.min(0.35, backspin * 0.0001);
    const liftMagnitude = 0.5 * Cl * PHYS_CONSTANTS.RHO * BALL_AREA * relSpeed * relSpeed;

    const headingHorizontal = new THREE.Vector3(relativeVel.x, 0, relativeVel.z).normalize();
    liftForce.set(-headingHorizontal.z, 0, headingHorizontal.x)
            .cross(relativeVel)
            .normalize()
            .multiplyScalar(liftMagnitude);

    if (liftForce.y < 0) liftForce.y *= -1; 
    }

    return { dragForce, liftForce };
}

