/*
Q49. Shopping Cart Invoice: Use forEach() to print each product's name, price, quantity and subtotal.
*/
const shoppingCart = [
  { name: "Laptop", price: 1000, quantity: 1 },
  { name: "Smartphone", price: 500, quantity: 2 },
  { name: "Tablet", price: 300, quantity: 3 },
  { name: "Headphones", price: 100, quantity: 4 },
  { name: "Smartwatch", price: 200, quantity: 5 },
];

shoppingCart.forEach((item) => {
  const subtotal = item.price * item.quantity;
  console.log(
    `Product: ${item.name}, Price: ${item.price}, Quantity: ${item.quantity}, Subtotal: ${subtotal}`,
  );
});
