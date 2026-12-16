// prime number check
function isPrime(num) {
  // if number is less than or equal 1 or is NOT a whole number e.g decimals
  if (num <= 1 || !Number.isInteger(num)) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    // if num divided by i has a remainer of 0 then its an even = not prime
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// export function
module.exports = { isPrime };
