// backend/jobs/dailyJob.js
const { Bill } = require('../models');
const { sendInApp } = require('../services/notificationService');

module.exports = async () => {
  const dueSoon = await Bill.findAll({
    where: {
      dueDate: {
        [Op.between]: [new Date(), new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)],
      },
      status: 'pending',
    },
  });

  dueSoon.forEach(bill => {
    sendInApp(bill.userId, `⚠️ ${bill.name} due soon!`);
  });
};