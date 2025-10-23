// backend/jobs/setupCron.js
const cron = require('node-cron');
const dailyJob = require('./dailyJob');

cron.schedule('0 9 * * *', async () => {
  console.log('Running daily job...');
  await dailyJob();
});