// uppercase
function getUpperCase(string) {
  return string.toUpperCase();
}

// lowercase
function getLowerCase(string) {
  return string.toLowerCase();
}

// capitalize only the first word
function getSentenceCase(string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}
getSentenceCase("nicholas toussaint"); // output Nicholas toussaint

// capitalize first letter of every word
function getProperCase(string) {
  let words = string.toLowerCase().split(" ");
  return words
    .map((word) => word.charAt(0).toUpperCase() + word.substring(1))
    .join(" ");
}
console.log(getProperCase("hello world"));

// export functions so other modules can import and use them
module.exports = {
  getUpperCase,
  getLowerCase,
  getSentenceCase,
  getProperCase,
};
