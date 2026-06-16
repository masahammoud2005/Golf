import * as THREE from 'three';

export default class Bat {
    constructor() {
        this.mesh = new THREE.Group();

        const shaftMaterial = new THREE.MeshStandardMaterial({
            color: 0xdddddd,
            metalness: 0.8,
            roughness: 0.1
        });
        const gripMaterial = new THREE.MeshStandardMaterial({
            color: 0x151515,
            roughness: 0.8
        });
        const headMaterial = new THREE.MeshStandardMaterial({
            color: 0x282828,
            metalness: 0.7,
            roughness: 0.2
        });

        const shaftLength = 3.5;
        const gripLength = 0.8;

        this.batContainer = new THREE.Group();

        const shaftGeometry = new THREE.CylinderGeometry(0.03, 0.02, shaftLength, 16);
        const shaft = new THREE.Mesh(shaftGeometry, shaftMaterial);
        shaft.position.y = shaftLength / 2;
        this.batContainer.add(shaft);

        const gripGeometry = new THREE.CylinderGeometry(0.035, 0.032, gripLength, 16);
        const grip = new THREE.Mesh(gripGeometry, gripMaterial);
        grip.position.y = shaftLength - (gripLength / 2);
        this.batContainer.add(grip);

        const headGeometry = new THREE.BoxGeometry(0.5, 0.25, 0.3);
        const head = new THREE.Mesh(headGeometry, headMaterial);

        head.position.set(0.25, 0.125, 0);
        this.batContainer.add(head);

        this.mesh.add(this.batContainer);

        this.batContainer.rotation.z = Math.PI / 5;   
        this.batContainer.rotation.x = -Math.PI / 12; 
    }

    update(position, rotation) {

        this.mesh.position.copy(position);

        const forward = new THREE.Vector3(
            Math.sin(rotation),
            0,
            Math.cos(rotation)
        ).normalize();

        const right = new THREE.Vector3(
            -Math.cos(rotation),
            0,
            Math.sin(rotation)
        ).normalize();

        const distanceBehind = -0.2;
        const shiftRight = 0.3;    

        this.mesh.position.add(forward.clone().multiplyScalar(-distanceBehind));
        this.mesh.position.add(right.clone().multiplyScalar(shiftRight));

        this.mesh.position.y -= 0.2;

        this.mesh.rotation.y = rotation + Math.PI / 2;

    }
}