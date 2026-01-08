/* 
Problem 1: Reverse a String
Write a function that takes a string and returns it reversed.
Example:
Input: "hello"
Output: "olleh"
*/
import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";

const rl = createInterface({ input, output });
rl.question("Enter a string to reverse: ", function (a) {
  // a is the input string
  // Function to reverse the string using a loop
  function reverseString(str) {
    // Initialize an empty string to hold the reversed string
    let reversed = "";
    // [ Iterate from the last index (length - 1) of the string to the beginning , decrementing the index ]
    for (let i = str.length - 1; i >= 0; i--) {
      // Append each character to the reversed string
      reversed += str[i];
    }
    return reversed;
    // return str.split("").reverse().join(""); // using built-in functions
  }

  console.log(`The reversed string is:  ${reverseString(a)}`);
  rl.close();
});
