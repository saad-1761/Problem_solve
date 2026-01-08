/**
 *
Problem 10: PingPong Challenge
Write a function that prints numbers from 1 to 20.
Example:
For multiples of 3, print "Ping"
For multiples of 5, print "Pong"
*/

import { createInterface } from "readline";
import { stdin as input, stdout as output } from "process";
const rl = createInterface({ input, output });
rl.question("PingPong Challenge - Press Enter to start: ", function (a) {
  function pingPong(n) {
    for (let i = 1; i <= n; i++) {
      if (i % 3 === 0 && i % 5 === 0) console.log("PingPong");
      else if (i % 5 === 0) console.log("Pong");
      else if (i % 3 === 0) console.log("Ping");
      else console.log(i);
    }
  }
  const num = parseInt(a);
  pingPong(num);
  rl.close();
});
