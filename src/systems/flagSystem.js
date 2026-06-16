// function updateFlag(
//   flag,
//   wind
// ) {

//   const time = Date.now() * 0.01

//   flag.rotation.y =
//     wind * 0.05

//   flag.rotation.z =
//     Math.sin(time)
//     * 0.08
//     * Math.abs(wind) * 0.1

// }

// export default updateFlag

function updateFlag(flag, windDirection, windStrength) {
  if (!flag) return;

  const time = Date.now() * 0.01;

  // 1. تدوير العلم بالكامل حول العمود لينظر في اتجاه هبوب الرياح (ليصبح القماش خلف العمود دائماً بالنسبة للمجرى)
  let targetRotationY = 0;
  switch (windDirection) {
    case 'North': 
      targetRotationY = 0; // الرياح تدفع نحو Z+، العلم يمتد نحو Z+
      break;
    case 'South': 
      targetRotationY = Math.PI; // الرياح تدفع نحو Z-، العلم يلتف تماماً لينظر نحو Z-
      break;
    case 'East':  
      targetRotationY = Math.PI / 2; // الرياح تدفع نحو X+، العلم يمتد نحو X+
      break;
    case 'West':  
      targetRotationY = -Math.PI / 2; // الرياح تدفع نحو X-، العلم يمتد نحو X-
      break;
  }
  
  flag.rotation.y = targetRotationY;
  flag.rotation.z = 0; // تصفير الدوران الصلب القديم

  // 2. محاكاة تموج القماش الحقيقي (تعديل النقاط الداخلية للـ Geometry)
  const positionAttribute = flag.geometry.attributes.position;
  
  if (windStrength === 0) {
    // إذا لم تكن هناك رياح، يعود القماش مستقيماً تماماً
    for (let i = 0; i < positionAttribute.count; i++) {
      positionAttribute.setZ(i, 0);
    }
  } else {
    // إعدادات سرعة وطول الموجة بناءً على قوة الرياح
    const waveSpeed = time * (1 + windStrength * 0.15);
    const waveLength = 8.0; 

    for (let i = 0; i < positionAttribute.count; i++) {

      const x = positionAttribute.getX(i); 

      const waveFactor = x / 0.6; 
      
      const zWave = Math.sin(waveSpeed - (x * waveLength)) * (0.015 * windStrength) * waveFactor;
      
      positionAttribute.setZ(i, zWave);
    }
  }

  positionAttribute.needsUpdate = true;
}

export default updateFlag;