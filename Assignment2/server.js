const fs = require("fs");

const fileName = "log.txt";

// Apend
fs.appendFileSync(
  fileName,
  `\nLog added at ${new Date().toLocaleTimeString()}\n`
);

console.log("Data appended succesfully\n");

// Blocking Function

function fileBlocking() {
  console.log("Blocking read\n");
  const data = fs.readFileSync(fileName, "utf-8");
  console.log(data);
  console.log("Blocking read done\n");
}

// Non-blocking Function

function fileNonBlocking() {
  console.log("Non Blocking read\n");
  fs.readFile(fileName, "utf-8", (err, data) => {
    if (err) {
      console.log(err);
    }
    console.log(data);
    console.log("Non Blocking read done\n");
  });
}

fileBlocking();
fileNonBlocking();

// Events

console.log("Event loops handler\n");

setTimeout(() => {
  console.log("This is a settimeout\n");
}, 0);

setImmediate(() => {
  console.log("This is a setimmediate\n");
});

process.nextTick(() => {
  console.log("This is a processtick\n");
});

console.log("Event loop handler done");
