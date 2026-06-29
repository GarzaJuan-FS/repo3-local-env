const http = require("http");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const secret = process.env.LOCAL_SECRET || "<missing LOCAL_SECRET>";
const hostname = "localhost";
const port = 3003;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(["Repo 3: Local-only .env file", `Secret: ${secret}`].join("\n"));
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
