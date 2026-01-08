/*
Problem 3: Check for Palindrome
Write a function that checks if a string is a palindrome (reads the same forward and backward).
Example:
Input: "madam"
Output: true
Input: "hello"
Output: false
*/
import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question("Enter a string to check for palindrome: ", function (a) {
  // a is the input string
  // Function to check if the string is a palindrome
  function isPalindrome(str) {
    const len = str.length; // get the length of the string
    for (let i = 0; i < len / 2; i++) {
      // iterate through half of the string
      if (str[i] !== str[len - 1 - i]) {
        // compare characters from start and end
        return false; // if they don't match, it's not a palindrome
      }
    }
    return true; // if all characters match, it's a palindrome
  }
  console.log(isPalindrome(a));
  rl.close();
});
