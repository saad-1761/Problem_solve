/*
Problem 9: Find the Factorial of a Number
Write a function that calculates the factorial of a number using a loop.
Example:
Input: 5
Output: 120
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question("Enter a number to find its factorial: ", function (a) {
  function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }
  const num = parseInt(a);
  console.log(factorial(num));
  rl.close();
});
