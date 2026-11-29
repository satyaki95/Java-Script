/*
Q57. Callback Function: Create processOrder() that accepts a callback and executes it after order processing.
*/
function processOrder(order, callback) {
  console.log(`Processing order: ${order}`);
  callback(order);
}

processOrder("Order #1001", (order) => {
  console.log(`${order} has been processed successfully.`);
});
