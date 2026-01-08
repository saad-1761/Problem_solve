/* Problem 2: Count Vowels in a String
Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
Example:
Input: "programming"
Output: 3
*/
import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });

rl.question("Enter a string to count vowels: ", function (a) {
  // a is the input string
  // Function to count vowels in the string
  function countVowels(str) {
    let count = 0; // Initialize a counter for vowels
    const vowels = "aeiouAEIOU"; // Define a string containing all vowels (both lowercase and uppercase)
    for (let char of str) {
      // iterate through each character in the string
      if (vowels.includes(char)) {
        // check if the character is a vowel
        count++; // increment the count
      }
    }
    return count; // return the total count of vowels
  }
  console.log(`Number of vowel: ${countVowels(a)}`);
  rl.close();
});
