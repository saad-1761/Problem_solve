/**
Problem 8: Capitalize First Letter of Each Word
Write a function that capitalizes the first letter of each word in a string.
Example:
Input: "hello world"
Output: "Hello World"
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question("Enter a string to capitalize each word: ", function (a) {
  //using for loop
  function capitalizeWords(str) {
    const words = str.split(" ");
    for (let i = 0; i < words.length; i++) {
      words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
    //   using arrow function
    //   const capitalizeWords = (str) => {
    //     return str
    //       .split(" ")
    //       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    //       .join(" ");
  }
  console.log(capitalizeWords(a));
  rl.close();
});
