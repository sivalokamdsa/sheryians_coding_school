const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req);
  res.end("Got the request");
});

server.listen(3000, () => {
  console.log("server is running under the port", 3000);
});
