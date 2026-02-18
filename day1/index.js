// const math = require("./math");

// console.log(math.add(3, 4));

// const fs = require("fs");

// fs.writeFileSync("test.txt", "I am learning Backend");

// const data = fs.readFileSync("text.txt", "utf8");

// console.log(data);

// const server = http.createServer((req, res) => {
//   res.write("Server is Running");
//   res.end();
// });

// server.listen(8000, () => {
//   console.log("Server running at port 8000...");
// });

const http = require("http");

const calculator = require("./calculator");

const server = http.createServer((req, res) => {
  if (req.url === "/add") {
    res.write("addition is " + calculator.add(3, 5));
  } else if (req.url === "/subract") {
    res.write("sub is " + calculator.subract(3, 5));
  }

  res.end();
});

server.listen(8000, () => {
  console.log("Server running at port 8000...");
});
