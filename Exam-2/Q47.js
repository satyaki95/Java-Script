/*
Q47. Calculate Total Sales: Use forEach() to calculate total sales from an array of daily sales amounts.
*/
const dailySales = [100, 200, 150, 300, 250];

let totalSales = 0;

dailySales.forEach((sale) => {
  totalSales += sale;
});

console.log(`Total Sales: ${totalSales}`);
