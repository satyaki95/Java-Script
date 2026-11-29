/*
Q52. Category-wise Product Report: Use forEach() to count how many products belong to each category.
*/
const products = [
  { name: "Laptop", category: "Electronics" },
  { name: "Smartphone", category: "Electronics" },
  { name: "Tablet", category: "Electronics" },
  { name: "Headphones", category: "Accessories" },
  { name: "Smartwatch", category: "Accessories" },
];

const categoryCount = {};

products.forEach((product) => {
  if (categoryCount[product.category]) {
    categoryCount[product.category]++;
  } else {
    categoryCount[product.category] = 1;
  }
});
console.log(categoryCount);
