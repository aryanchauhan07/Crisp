export const formatMacros = (macros) => {
  if (!macros) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
  
  return {
    calories: Math.round(macros.calories || 0),
    protein: Math.round(macros.protein || 0),
    carbs: Math.round(macros.carbs || 0),
    fat: Math.round(macros.fat || 0)
  };
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getPercentage = (value, goal) => {
  if (!goal) return 0;
  return Math.min(Math.round((value / goal) * 100), 100);
};
