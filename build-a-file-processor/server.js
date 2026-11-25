const fs = require("fs");
console.log(fs);

// reading files
// old method
const data = fs.readFileSync("assets/poem.txt", { encoding: "utf8" });
console.log(data);

// newer method
fs.readFile("assets/poem.txt", { encoding: "utf8" }, (err, data) => {
    console.log(data);
})

// another way of doing it w Promises
const fsPromises = require("fs/promises");

async function main() {
    const data = await fsPromises.readFile("assets/poem.txt", {
        encoding: "utf8",
    });
    console.log(data);
}
main();

// fs.writeFileSync creates a file (or overwrites it) synchronously. 
fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");

// add content to an existing file without overwriting it
// if file doesn't exist -> it is created
fs.appendFileSync("assets/output.txt", "\nSecond line");

// fs.existsSync checks whether a file or directory exists and returns a boolean:
const exists = fs.existsSync("assets/output.txt");
console.log(exists); // true or false

// fs.readdirSync reads the contents of a directory and returns an array of file and folder names:
const entries = fs.readdirSync("assets");
console.log(entries);

// Buffer
const buf = Buffer.from("Hello, Node!")
console.log(buf);
console.log(buf.toString("utf8"));