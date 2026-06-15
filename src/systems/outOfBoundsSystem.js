import { PHYS_CONSTANTS } from '../physics/constants'

export function checkOutOfBounds(
    golfBall,
    velocity
) {

    const outX =
        Math.abs(golfBall.position.x) >
        PHYS_CONSTANTS.LIMIT

    const outZ =
        Math.abs(golfBall.position.z) >
        PHYS_CONSTANTS.LIMIT

    if (
        (outX || outZ) &&
        golfBall.position.y >
        PHYS_CONSTANTS.OUT_OF_BOUNDS_HEIGHT
    ) {
        return true
    }

    console.log(
        golfBall.position.x,
        golfBall.position.y,
        golfBall.position.z
    );

    return false
}