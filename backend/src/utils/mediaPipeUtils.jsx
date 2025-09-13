// backend/src/utils/mediaPipeUtils.js
export const normalizeLandmarks = (landmarks) => {
  if (!landmarks || landmarks.length === 0) return [];
  
  // Encontrar puntos mínimos y máximos para normalización
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  
  landmarks.forEach(lm => {
    minX = Math.min(minX, lm.x);
    minY = Math.min(minY, lm.y);
    minZ = Math.min(minZ, lm.z);
    maxX = Math.max(maxX, lm.x);
    maxY = Math.max(maxY, lm.y);
    maxZ = Math.max(maxZ, lm.z);
  });
  
  // Normalizar a escala 0-1
  const rangeX = maxX - minX;
  const rangeY = maxY - minY;
  const rangeZ = maxZ - minZ;
  
  return landmarks.map(lm => ({
    x: rangeX !== 0 ? (lm.x - minX) / rangeX : 0,
    y: rangeY !== 0 ? (lm.y - minY) / rangeY : 0,
    z: rangeZ !== 0 ? (lm.z - minZ) / rangeZ : 0
  }));
};

export const calculateDistance = (landmarks1, landmarks2) => {
  if (!landmarks1 || !landmarks2 || landmarks1.length !== landmarks2.length) {
    return Infinity;
  }
  
  let totalDistance = 0;
  for (let i = 0; i < landmarks1.length; i++) {
    const dx = landmarks1[i].x - landmarks2[i].x;
    const dy = landmarks1[i].y - landmarks2[i].y;
    const dz = landmarks1[i].z - landmarks2[i].z;
    totalDistance += Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
  
  return totalDistance / landmarks1.length;
};