/*
Problem 4: Find the Maximum Number
Write a function that takes an array of numbers and returns the largest number.
Example:
Input: [5, 1, 9, 3]
Output: 9
*/
import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question(
  "Enter numbers separated by commas to find the maximum: ",
  function (a) {
    // a is a string input from user
    // Function to find the maximum number in an array
    function findMax(arr) {
      // arr is an array of numbers
      let max = arr[0]; // Initialize max with the first element of the array
      for (let num of arr) {
        // Iterate through each number in the array
        if (num > max) {
          // Compare current number with max
          max = num; // Update max if the current number is greater
        }
      }
      return max;
    }
    const numArray = a.split(",").map(Number); // Convert input string to array of numbers
    console.log(`Maximum number of the array : ${findMax(numArray)}`); // Output the maximum number
    rl.close();
  }
);
