const assert = require("node:assert/strict");
const primeChecker = require("./index"); // importing prime checker function

// testing function

assert.strictEqual(primeChecker.isPrime(3), true);
assert.strictEqual(primeChecker.isPrime(0), false);

console.log(primeChecker.isPrime(3)); // true
console.log(primeChecker.isPrime(0)); // false
console.log(primeChecker.isPrime(7)); // true
console.log(primeChecker.isPrime(10)); // false
console.log("All tests passed!");
