// requiring modules
const http = require("http");
const PORT = 3000;

const getMessage = require("./helper.js");

// defining server
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });

  res.end("Welcome to Node.js!");
});

// Logging helper function

console.log(getMessage());

// showing running status with port
server.listen(PORT, "localhost", () => {
  console.log(`Server running on ${PORT}`);
});
