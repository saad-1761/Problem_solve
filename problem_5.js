/*
Problem 5: Remove Duplicates from an Array
Write a function that removes all duplicate numbers from an array.
Example:
Input: [1, 2, 2, 3, 4, 4]
Output: [1, 2, 3, 4]
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question(
  "Enter numbers separated by commas to remove duplicates: ",
  function (a) {
    // a is a string input from user
    console.log("Input array:", a);
    // Function to remove duplicates from an array
    function removeDuplicates(arr) {
      const uniqueSet = new Set(arr); // Create a Set from the array to remove duplicates ,{ Sets automatically discard duplicate values }
      return Array.from(uniqueSet); // Convert the Set back to an array

      // const uniqueSet = [...new Set(arr)]; // Alternative way using spread operator
      // return uniqueSet;
    }

    const numArray = a.split(",").map(Number); // Convert input string to array of numbers
    console.log(removeDuplicates(numArray));
    rl.close();
  }
);
