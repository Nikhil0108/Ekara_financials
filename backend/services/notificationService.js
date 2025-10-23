// backend/services/notificationService.js
module.exports = {
  sendInApp: (userId, message) => {
    // Save to user notifications table (future)
    console.log(`Notification for ${userId}: ${message}`);
  },
  sendEmail: () => {}, // Stub
  sendSMS: () => {},   // Stub
};