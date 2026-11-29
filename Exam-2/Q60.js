/*
Q60. Recursive Function: Create a recursive function to calculate the factorial of a number.
*/
function factorial(number) {
  if (number < 0) {
    return "Factorial is not defined for negative numbers.";
  }

  if (number === 0 || number === 1) {
    return 1;
  }

  return number * factorial(number - 1);
}

console.log(factorial(5));
