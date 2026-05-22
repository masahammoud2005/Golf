import * as THREE from 'three'

let holeSound
let hitSound

function initAudio(camera) {

    const listener = new THREE.AudioListener()
    camera.add(listener)

    holeSound = new THREE.Audio(listener)
    hitSound = new THREE.Audio(listener)

    const loader = new THREE.AudioLoader()
    loader.load('/sounds/hole.mp3', (buffer) => {
        holeSound.setBuffer(buffer)
        holeSound.setVolume(0.6)
    })

    loader.load('/sounds/hit.mp3', (buffer) => {
        hitSound.setBuffer(buffer)
        hitSound.setVolume(0.6)
    })
}

function playHoleSound() {

    if (holeSound && !holeSound.isPlaying) {
        holeSound.play()
    }
}

function playHitSound() {

    if (hitSound && !hitSound.isPlaying) {
        hitSound.play()
    }
}

export {
    initAudio,
    playHoleSound,
    playHitSound
}