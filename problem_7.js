/* 
Problem 7: Find Even Numbers in an Array
Write a function that returns all even numbers from a given array.
Example:
Input: [1, 2, 3, 4, 5, 6]
Output: [2, 4, 6]
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question(
  "Enter numbers separated by commas to find even numbers: ",
  function (a) {
    function findEvenNumbers(arr) {
      const evenNumbers = [];
      for (let num of arr) {
        if (num % 2 === 0) {
          evenNumbers.push(num);
        }
      }
      return evenNumbers;
    }
    const numArray = a.split(",").map(Number); // Convert input string to array of numbers
    console.log(findEvenNumbers(numArray));
    rl.close();
  }
);
