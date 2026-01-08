/*
Problem 6: Sum of All Numbers in an Array
Write a function that returns the sum of all numbers in an array.
Example:
Input: [1, 2, 3, 4]
Output: 10
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question("Enter numbers separated by commas to sum: ", function (a) {
  function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
      sum += num;
    }
    return sum;
  }
  const numArray = a.split(",").map(Number); // Convert input string to array of numbers
  console.log(numArray);
  console.log(sumArray(numArray));

  rl.close();
});
