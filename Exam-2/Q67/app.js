import { add, subtract, multiply, divide } from "./calculator.js";

document.getElementById("results").innerHTML = `
  <p>10 + 5 = ${add(10, 5)}</p>
  <p>10 - 5 = ${subtract(10, 5)}</p>
  <p>10 * 5 = ${multiply(10, 5)}</p>
  <p>10 / 5 = ${divide(10, 5)}</p>
`;
