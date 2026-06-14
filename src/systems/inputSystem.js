const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
  arrowleft: false,
  arrowright: false,
  arrowup: false,
  arrowdown: false,
  ',': false,
  '.': false
};

let charging = false;
let decreasing = false;
let freeCamera = false;

function initializeInput(
  params,
  shoot,
  cameraShake,
  camera,
  setTimeOfDay = () => {},
) {
  let shootFn = typeof shoot === 'function' ? shoot : () => {}
  let cameraShakeFn = typeof cameraShake === 'function' ? cameraShake : () => {}

  window.addEventListener('keydown', (e) => {

    const key = e.key.toLowerCase();

    if (keys.hasOwnProperty(key)) {
      keys[key] = true;
    }
    if (key === '.') charging = true; 
    if (key === ',') decreasing = true; 
    
    if (key === 'c') {
      freeCamera = !freeCamera;
    }
    
    if (['1', '2', '3', '4'].includes(key)) {
      if (typeof setTimeOfDay === 'function') {
        setTimeOfDay(key);
      }
    }
    
    if (e.code === 'Space') {
      shootFn(params);
      cameraShakeFn(camera);
    }
  });
      
  window.addEventListener('keyup', (e) => {
    
    const key = e.key.toLowerCase();
    
    if (keys.hasOwnProperty(key)) {
      keys[key] = false;
    }
    if (key === '.') charging = false; 
    if (key === ',') decreasing = false; 

    if (e.code === 'Space') {
      charging = false;
      shootFn(params);
      cameraShakeFn(camera);
    }
  });

  return {
    isCharging: () => charging,
    isDecreasing: () => decreasing,
    isFreeCamera: () => freeCamera
  };
}

export {
  keys,
  initializeInput
};