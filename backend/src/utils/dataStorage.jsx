export const storeTrainingData = (vowel, poseData) => {
  const key = `train_${vowel}`;
  const existingData = JSON.parse(localStorage.getItem(key) || '[]');
  
  // Limitar a 100 muestras por vocal
  if (existingData.length >= 100) {
    existingData.shift(); // Eliminar la muestra más antigua
  }
  
  existingData.push(poseData);
  localStorage.setItem(key, JSON.stringify(existingData));
  
  return existingData.length;
};

export const getTrainingData = (vowel) => {
  const key = `train_${vowel}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
};

export const getTrainingProgress = () => {
  const vowels = ['A', 'E', 'I', 'O', 'U'];
  const progress = {};
  
  vowels.forEach(vowel => {
    const data = getTrainingData(vowel);
    progress[vowel] = data.length;
  });
  
  return progress;
};