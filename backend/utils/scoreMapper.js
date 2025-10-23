// backend/utils/scoreMapper.js
module.exports = (value, thresholds) => {
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (value >= thresholds[i].min) return thresholds[i].score;
  }
  return 0;
};