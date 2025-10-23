// backend/utils/dayOfWeekUtils.js
module.exports = {
  getDayName: (date) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(date).getDay()],
};