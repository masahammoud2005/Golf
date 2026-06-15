import * as THREE from 'three'
import { gameState } from '../game/state'
import { PHYS_CONSTANTS } from './constants'
import { calculateAerodynamicForces } from './aeroForces'
import { handleGroundInteraction } from './groundInteractions'
import { getTerrain } from '../game/terrain/terrainSystem'
import { checkOutOfBounds } from '../systems/outOfBoundsSystem'

const clock = new THREE.Clock();

function updatePhysics(
    golfBall,
    velocity,
    windVector,
    backspin,
    bunkers,
    ballMass = PHYS_CONSTANTS.BALL_MASS
) {
    let dt = clock.getDelta();
    if (dt > 0.05) dt = 0.05;

    if (golfBall.position.y > PHYS_CONSTANTS.GROUND_Y || velocity.y > 0) {

        const { dragForce, liftForce } = calculateAerodynamicForces(velocity, windVector, backspin);

        const totalAcceleration = new THREE.Vector3(0, -PHYS_CONSTANTS.g, 0);
        totalAcceleration.addScaledVector(dragForce, 1 / ballMass);
        totalAcceleration.addScaledVector(liftForce, 1 / ballMass);

        velocity.addScaledVector(totalAcceleration, dt);
        golfBall.position.addScaledVector(velocity, dt);

    }
    else {
        handleGroundInteraction(golfBall, velocity, bunkers, dt, gameState);
    }

        // If ball has crossed the world limit while high enough, it's out (loss).
        const isOut = checkOutOfBounds(
            golfBall,
            velocity
        )

        if (isOut) {

            velocity.set(0, 0, 0)

            gameState.isMoving = false

            console.log('OUT OF BOUNDS')

            return
        }

        // Otherwise, bounce off world walls when hitting the limits.
        if (Math.abs(golfBall.position.x) > PHYS_CONSTANTS.LIMIT) {
            velocity.x *= -0.7;
            golfBall.position.x = THREE.MathUtils.clamp(golfBall.position.x, -PHYS_CONSTANTS.LIMIT, PHYS_CONSTANTS.LIMIT);
        }
        if (Math.abs(golfBall.position.z) > PHYS_CONSTANTS.LIMIT) {
            velocity.z *= -0.7;
            golfBall.position.z = THREE.MathUtils.clamp(golfBall.position.z, -PHYS_CONSTANTS.LIMIT, PHYS_CONSTANTS.LIMIT);
        }
}

export default updatePhysics;