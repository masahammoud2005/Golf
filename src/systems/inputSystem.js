const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
  arrowleft: false,
  arrowright: false,
  arrowup: false,
  arrowdown: false
};

let charging = false;
let freeCamera = false;

function initializeInput(
  params,
  shoot,
  cameraShake,
  camera,
  setTimeOfDay,
  trajectoryLine,
  golfBall
) {

  window.addEventListener('keydown', (e) => {

    const key = e.key.toLowerCase();

    if (keys.hasOwnProperty(key)) {
      keys[key] = true;
    }

    if (key === 'c') {
      freeCamera = !freeCamera;
    }

    if (['1', '2', '3', '4'].includes(key)) {
      setTimeOfDay(key);
    }

    if (e.code === 'Space') {
      charging = true;
    }
  });

  window.addEventListener('keyup', (e) => {

    const key = e.key.toLowerCase();

    if (keys.hasOwnProperty(key)) {
      keys[key] = false;
    }

    if (e.code === 'Space') {
      charging = false;
      shoot(params);
      cameraShake(camera);
    }
  });

  return {
    isCharging: () => charging,
    isFreeCamera: () => freeCamera
  };
}

export {
  keys,
  initializeInput
};