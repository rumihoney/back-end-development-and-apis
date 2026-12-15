const { error } = require("console");
const fs = require("fs");

// console.log(fs);

// const data = fs.readFileSync("assets/poem.txt", { encoding: "utf8" });
// console.log(data);

// fs.readFile("assets/poem.txt", { encoding: "utf8" }, (error, data) => {
//   console.log(data);
// });

// const fsPromises = require("fs/promises");

// async function main() {
//   const data2 = await fsPromises.readFile("assets/poem.txt", {
//     encoding: "utf8",
//   });
//   console.log(data2);
// }

// main();

// fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");

// fs.appendFileSync("assets/output.txt", "\nSecond line");

// const exists = fs.existsSync("assets/output.txt");
// console.log(exists); // true or false

// const entries = fs.readdirSync("assets");
// console.log(entries);

// const buf = Buffer.from("Hello, Node!");
// console.log(buf);
// console.log(buf.toString("hex"));
// console.log(buf.toString("base64"));

// const buf2 = Buffer.alloc(8, 0xff);
// console.log(buf2); // <Buffer ff ff ff ff ff ff ff ff>

// const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");
// console.log(decoded);

// const crypto = require("crypto");
// const hash = crypto.createHash("sha256").update("freeCodeCamp!").digest("hex");
// console.log(hash); // output : a58ba4988d1062ed6d4f35b655b9e68df6395a5f17f8b531d7f38baaaa3153f5

// const random = crypto.randomBytes(16).toString("hex");
// console.log(random); // output : cb009734667d293392d2481d7ac7b317

// const id = crypto.randomUUID();
// console.log(id); // output : 1d6ec389-4381-45b1-8fac-039f0d731478

// const os = require("os");
// console.log(os.platform()); // linux
// console.log(os.arch()); // x64
// console.log(os.hostname()); // codespaces-fd2d66
// console.log(os.totalmem()); // total system memory in bytes = 8328060928
// console.log(os.freemem()); // available memory in bytes = 2494046208
// console.log(os.uptime()); // system uptime in seconds = 7483.63

// // print number of CPU cores
// console.log(os.cpus().length); // 2

// // path module
// const path = require("path");
// const filePath = path.join(__dirname, "assets", "poem.txt");
// console.log(filePath);

// console.log(path.basename("poem.txt")); // last portion of a path (filename)
// console.log(path.dirname("poem.txt")); // directory portion of a path
// console.log(path.extname("poem.txt")); // file extension (including the dot)

// console.log(path.join("assets", "..", "server.js"));
// console.log(path.resolve("assets", "..", "server.js"));

// const parsedFile = path.parse(filePath);
// console.log(parsedFile);

// // process method
// console.log(process.version);
// console.log(process.platform);
// console.log(process.env.NODE_ENV);

// console.log(process.argv);
// console.log(process.argv[2]);

// console.log(process.stdout.write("Hello from stdout\n"));
// console.log(process.stderr.write("Hello from stderr\n"));

// stream module
const readable = fs.createReadStream("assets/poem.txt", { encoding: "utf8" });

readable.on("data", (chunk) => {
  console.log(chunk);
});

readable.on("end", () => {
  console.log("Done reading");
});

const writable = fs.createWriteStream("assets/stream-output.txt");
readable.pipe(writable);
