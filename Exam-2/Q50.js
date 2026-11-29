/*
Q50. Notification System: Display each notification with a serial number using forEach().
*/
const notifications = [
  "You have a new message.",
  "Your order has been shipped.",
  "You have a pending request.",
  "A new update is available.",
  "You have a meeting scheduled.",
];

notifications.forEach((notification, index) => {
  console.log(`${index + 1}. ${notification}`);
});
