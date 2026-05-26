import * as THREE from 'three'

export const PHYS_CONSTANTS = {
    g: 9.81,                  
    RHO: 1.225,              
    BALL_MASS: 0.04593,       
    BALL_RADIUS: 0.021335,  
    GROUND_Y: 0.2,            
    LIMIT: 250                
};

export const BALL_AREA = Math.PI * Math.pow(PHYS_CONSTANTS.BALL_RADIUS, 2);