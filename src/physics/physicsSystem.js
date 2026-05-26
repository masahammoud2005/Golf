    import * as THREE from 'three'
    import { gameState } from '../game/state'
    import { PHYS_CONSTANTS } from './constants'
    import { calculateAerodynamicForces } from './aeroForces'
    import { handleGroundInteraction } from './groundInteractions'

    const clock = new THREE.Clock();

    function updatePhysics(golfBall, velocity, windVector, backspin, bunkers) {
    let dt = clock.getDelta();
    if (dt > 0.05) dt = 0.05;

    if (golfBall.position.y > PHYS_CONSTANTS.GROUND_Y || velocity.y > 0) {
        
        const { dragForce, liftForce } = calculateAerodynamicForces(velocity, windVector, backspin);

        const totalAcceleration = new THREE.Vector3(0, -PHYS_CONSTANTS.g, 0);
        totalAcceleration.addScaledVector(dragForce, 1 / PHYS_CONSTANTS.BALL_MASS);
        totalAcceleration.addScaledVector(liftForce, 1 / PHYS_CONSTANTS.BALL_MASS);

        velocity.addScaledVector(totalAcceleration, dt);
        golfBall.position.addScaledVector(velocity, dt);

    } 
    else {
        handleGroundInteraction(golfBall, velocity, bunkers, dt, gameState);
    }

    if (Math.abs(golfBall.position.x) > PHYS_CONSTANTS.LIMIT) {
        velocity.x = 0;
        golfBall.position.x = THREE.MathUtils.clamp(golfBall.position.x, -PHYS_CONSTANTS.LIMIT, PHYS_CONSTANTS.LIMIT);
    }
    if (Math.abs(golfBall.position.z) > PHYS_CONSTANTS.LIMIT) {
        velocity.z = 0;
        golfBall.position.z = THREE.MathUtils.clamp(golfBall.position.z, -PHYS_CONSTANTS.LIMIT, PHYS_CONSTANTS.LIMIT);
    }
    }

    export default updatePhysics;