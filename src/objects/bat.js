import * as THREE from 'three';

export default class Bat {
    constructor() {
        this.mesh = new THREE.Group();

        const handleGeometry = new THREE.CylinderGeometry(0.04, 0.07, 2, 16);
        const handleMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        
        handle.position.y = 0.75;
        handle.position.x = -0.4;
        handle.position.z = -0.3;
        handle.rotation.x = -Math.PI / 10
        this.mesh.add(handle);
    }

    update(position, rotation) {
        this.mesh.position.copy(position);
        this.mesh.rotation.y = rotation;
    }
}