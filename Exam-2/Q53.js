/*
Q53. Function Declaration: Create a reusable function that calculates a product's final price after a discount.
*/
function calculateFinalPrice(originalPrice, discount) {
  var finalPrice = originalPrice - originalPrice * discount;
  return finalPrice;
}

console.log(calculateFinalPrice(100, 0.2));
