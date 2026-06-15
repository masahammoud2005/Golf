import * as THREE from 'three'
import { PHYS_CONSTANTS } from './constants'
import { getTerrain } from '../game/terrain/terrainSystem'

export function handleGroundInteraction(golfBall, velocity, bunkers, dt, gameState) {

    let inBunker = false;

    bunkers.forEach((bunker) => {
        if (golfBall.position.distanceTo(bunker.position) < 1.8) {
            inBunker = true;
        }
    });

    const terrain = getTerrain()

    const e = terrain.bounce
    const mu_k = terrain.friction

    if (velocity.y < -0.1) {
        golfBall.position.y = PHYS_CONSTANTS.GROUND_Y;
        velocity.y = -e * velocity.y;
        velocity.x *= (1 - mu_k * 0.5);
        velocity.z *= (1 - mu_k * 0.5);
    }
    else {
        velocity.y = 0;
        golfBall.position.y = PHYS_CONSTANTS.GROUND_Y;

        const horizontalSpeed = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);

        if (horizontalSpeed > 0.01) {
            const deceleration = (5 / 7) * mu_k * PHYS_CONSTANTS.g;
            const speedReduction = deceleration * dt;
            const newSpeed = Math.max(0, horizontalSpeed - speedReduction);

            velocity.x = (velocity.x / horizontalSpeed) * newSpeed;
            velocity.z = (velocity.z / horizontalSpeed) * newSpeed;

            golfBall.position.addScaledVector(velocity, dt);
        }
        else {
            velocity.set(0, 0, 0);
            gameState.isMoving = false;
        }
        console.log(getTerrain())
    }
}

